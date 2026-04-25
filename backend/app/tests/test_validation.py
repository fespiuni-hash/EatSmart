def test_register_duplicate_email(client):
    payload = {"name": "T", "email": "dup@example.com", "password": "password123"}
    r = client.post("/auth/register", json=payload)
    assert r.status_code == 201
    r = client.post("/auth/register", json=payload)
    assert r.status_code == 400


def test_meals_requires_auth(client):
    r = client.get("/meals/?date=2026-01-01")
    assert r.status_code in (401, 403)

