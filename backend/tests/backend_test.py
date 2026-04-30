"""Backend API tests for Fundamental.co — leads + status endpoints."""
import os
import uuid
from datetime import datetime

import pytest
import requests
from dotenv import load_dotenv

load_dotenv("/app/frontend/.env")

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="session")
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root / status ----------
class TestRoot:
    def test_root_status_online(self, api_client):
        r = api_client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "online"
        assert data.get("service") == "Fundamental.co"


class TestStatusChecks:
    def test_post_status(self, api_client):
        payload = {"client_name": f"TEST_{uuid.uuid4().hex[:8]}"}
        r = api_client.post(f"{API}/status", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["client_name"] == payload["client_name"]
        assert "id" in data and isinstance(data["id"], str)
        assert "timestamp" in data

    def test_get_status_list(self, api_client):
        r = api_client.get(f"{API}/status")
        assert r.status_code == 200
        rows = r.json()
        assert isinstance(rows, list)
        for row in rows:
            assert "_id" not in row  # mongo _id must not leak
            assert "id" in row


# ---------- Leads ----------
class TestLeadsCreate:
    def test_create_lead_full_payload(self, api_client):
        payload = {
            "name": f"TEST_User_{uuid.uuid4().hex[:6]}",
            "email": f"test_{uuid.uuid4().hex[:6]}@example.com",
            "company": "TEST Co",
            "revenue_range": "₹2Cr – ₹10Cr / yr",
            "industry": "Healthcare",
            "message": "TEST automated lead submission.",
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["company"] == payload["company"]
        assert data["revenue_range"] == payload["revenue_range"]
        assert data["industry"] == payload["industry"]
        assert data["message"] == payload["message"]
        assert "id" in data and isinstance(data["id"], str)
        assert "created_at" in data
        # ISO date parseable
        datetime.fromisoformat(data["created_at"].replace("Z", "+00:00"))
        # remember for later test
        TestLeadsCreate.last_email = payload["email"]

    def test_create_lead_minimal_payload(self, api_client):
        payload = {
            "name": f"TEST_min_{uuid.uuid4().hex[:6]}",
            "email": f"min_{uuid.uuid4().hex[:6]}@example.com",
            "message": "Minimum required fields only.",
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["company"] is None
        assert data["industry"] is None
        assert data["revenue_range"] is None

    def test_missing_name_returns_422(self, api_client):
        payload = {"email": "noname@example.com", "message": "missing name"}
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_missing_email_returns_422(self, api_client):
        payload = {"name": "TEST", "message": "missing email"}
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_missing_message_returns_422(self, api_client):
        payload = {"name": "TEST", "email": "a@b.com"}
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_invalid_email_returns_422(self, api_client):
        payload = {"name": "TEST", "email": "not-an-email", "message": "bad email"}
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_empty_name_returns_422(self, api_client):
        payload = {"name": "", "email": "a@b.com", "message": "empty name"}
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422


class TestLeadsList:
    def test_get_leads_returns_list(self, api_client):
        r = api_client.get(f"{API}/leads")
        assert r.status_code == 200
        rows = r.json()
        assert isinstance(rows, list)

    def test_get_leads_no_mongo_id_leak_and_iso_dates(self, api_client):
        # Create a fresh lead so the list has at least 1
        payload = {
            "name": f"TEST_list_{uuid.uuid4().hex[:6]}",
            "email": f"list_{uuid.uuid4().hex[:6]}@example.com",
            "message": "list test",
        }
        cr = api_client.post(f"{API}/leads", json=payload)
        assert cr.status_code == 201
        new_id = cr.json()["id"]

        r = api_client.get(f"{API}/leads")
        assert r.status_code == 200
        rows = r.json()
        assert len(rows) >= 1
        ids = [row.get("id") for row in rows]
        assert new_id in ids, "Newly created lead missing in GET list"
        for row in rows:
            assert "_id" not in row, "MongoDB _id leaked in response"
            assert "id" in row
            assert "created_at" in row
            # parseable ISO date (or already datetime serialized by FastAPI)
            datetime.fromisoformat(str(row["created_at"]).replace("Z", "+00:00"))
