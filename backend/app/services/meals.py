from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.food import Food
from app.models.meal_entry import MealEntry
from app.models.meal_item import MealItem
from app.models.user import User
from app.schemas.meals import MealParsedItem


def _normalize_food_name(name: str) -> str:
    return " ".join(name.strip().lower().split())


def upsert_food_from_parsed(db: Session, parsed: MealParsedItem) -> Food:
    normalized = _normalize_food_name(parsed.food_name)
    existing = db.scalar(select(Food).where(Food.name == normalized))
    if existing:
        return existing

    grams = float(parsed.estimated_grams)
    per_100 = 100.0 / grams
    food = Food(
        name=normalized,
        calories_per_100g=parsed.calories * per_100,
        protein=parsed.protein_g * per_100,
        carbs=parsed.carbs_g * per_100,
        fats=parsed.fat_g * per_100,
    )
    db.add(food)
    db.flush()
    return food


def create_meal_entry(
    db: Session,
    *,
    user: User,
    date,
    meal_type,
    raw_text_input: str,
    parsed_items: list[MealParsedItem],
) -> MealEntry:
    entry = MealEntry(
        user_id=user.id,
        date=date,
        meal_type=meal_type,
        raw_text_input=raw_text_input,
    )
    db.add(entry)
    db.flush()

    for parsed in parsed_items:
        food = upsert_food_from_parsed(db, parsed)
        item = MealItem(
            meal_entry_id=entry.id,
            food_id=food.id,
            quantity_grams=parsed.estimated_grams,
        )
        db.add(item)

    db.flush()
    return entry


def compute_item_macros(food: Food, grams: int) -> dict[str, float]:
    factor = float(grams) / 100.0
    return {
        "calories": food.calories_per_100g * factor,
        "protein_g": food.protein * factor,
        "carbs_g": food.carbs * factor,
        "fat_g": food.fats * factor,
    }

