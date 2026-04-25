def test_register_and_login_and_me(client):
    register = {
        "name": "Test User",
        "email": "test@example.com",
        "password": "password123",
        "daily_calorie_goal": 2200,
    }
    r = client.post("/auth/register", json=register)
    assert r.status_code == 201, r.text
    data = r.json()
    assert data["email"] == "test@example.com"

    r = client.post("/auth/login", json={"email": "test@example.com", "password": "password123"})
    assert r.status_code == 200, r.text
    token = r.json()["access_token"]

    r = client.get("/users/me", headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200, r.text
    me = r.json()
    assert me["email"] == "test@example.com"


def test_login_wrong_password(client):
    client.post(
        "/auth/register",
        json={"name": "A", "email": "a@example.com", "password": "password123"},
    )
    r = client.post("/auth/login", json={"email": "a@example.com", "password": "wrong"})
    assert r.status_code == 401

