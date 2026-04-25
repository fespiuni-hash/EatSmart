from datetime import date

import app.services.meal_parser as meal_parser


def _register_and_token(client):
    client.post(
        "/auth/register",
        json={"name": "T", "email": "t@example.com", "password": "password123"},
    )
    r = client.post("/auth/login", json={"email": "t@example.com", "password": "password123"})
    return r.json()["access_token"]


def test_create_and_list_and_delete_meal(monkeypatch, client):
    token = _register_and_token(client)

    def fake_parse(_raw):
        return [
            {
                "food_name": "grilled chicken",
                "estimated_grams": 200,
                "calories": 330,
                "protein_g": 62,
                "carbs_g": 0,
                "fat_g": 7,
            },
            {
                "food_name": "rice",
                "estimated_grams": 150,
                "calories": 195,
                "protein_g": 4,
                "carbs_g": 42,
                "fat_g": 1,
            },
        ]

    monkeypatch.setattr(meal_parser, "parse_meal_text", lambda raw: meal_parser._items_adapter.validate_python(fake_parse(raw)))

    today = date.today().isoformat()
    r = client.post(
        "/meals/",
        json={"raw_text_input": "chicken and rice", "meal_type": "lunch", "date": today},
        headers={"Authorization": f"Bearer {token}"},
    )
    assert r.status_code == 200, r.text
    meal_id = r.json()["id"]

    r = client.get(
        f"/meals/?date={today}",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert r.status_code == 200, r.text
    meals = r.json()
    assert len(meals) == 1
    assert meals[0]["id"] == meal_id
    assert meals[0]["totals"]["calories"] > 0

    r = client.delete(
        f"/meals/{meal_id}",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert r.status_code == 200


def test_dashboard_today(monkeypatch, client):
    token = _register_and_token(client)
    today = date.today().isoformat()

    monkeypatch.setattr(
        meal_parser,
        "parse_meal_text",
        lambda raw: meal_parser._items_adapter.validate_python(
            [
                {
                    "food_name": "salad",
                    "estimated_grams": 300,
                    "calories": 150,
                    "protein_g": 5,
                    "carbs_g": 20,
                    "fat_g": 6,
                }
            ]
        ),
    )

    client.post(
        "/meals/",
        json={"raw_text_input": "salad", "meal_type": "dinner", "date": today},
        headers={"Authorization": f"Bearer {token}"},
    )

    r = client.get("/dashboard/today", headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["date"] == today
    assert data["calories_consumed"] > 0

