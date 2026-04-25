from datetime import date as date_type

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.core.exceptions import NotFoundError
from app.db import get_db
from app.deps import get_current_user
from app.models.meal_entry import MealEntry
from app.models.meal_item import MealItem
from app.models.user import User
from app.schemas.meals import MealCreate, MealEntryOut, MealItemOut
from app.services import meal_parser
from app.services.meals import compute_item_macros, create_meal_entry


router = APIRouter(prefix="/meals", tags=["meals"])


def _entry_to_out(entry: MealEntry) -> MealEntryOut:
    items_out: list[MealItemOut] = []
    totals = {"calories": 0.0, "protein_g": 0.0, "carbs_g": 0.0, "fat_g": 0.0}

    for item in entry.items:
        macros = compute_item_macros(item.food, item.quantity_grams)
        for k in totals:
            totals[k] += float(macros[k])

        items_out.append(
            MealItemOut(
                id=item.id,
                food_id=item.food_id,
                food_name=item.food.name,
                quantity_grams=item.quantity_grams,
                calories=float(macros["calories"]),
                protein_g=float(macros["protein_g"]),
                carbs_g=float(macros["carbs_g"]),
                fat_g=float(macros["fat_g"]),
            )
        )

    return MealEntryOut(
        id=entry.id,
        date=entry.date,
        meal_type=entry.meal_type,
        raw_text_input=entry.raw_text_input,
        items=items_out,
        totals=totals,
    )


@router.post("/", response_model=MealEntryOut)
def create_meal(
    payload: MealCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> MealEntryOut:
    parsed_items = meal_parser.parse_meal_text(payload.raw_text_input)
    entry = create_meal_entry(
        db,
        user=current_user,
        date=payload.date,
        meal_type=payload.meal_type,
        raw_text_input=payload.raw_text_input,
        parsed_items=parsed_items,
    )
    db.commit()

    entry = db.scalar(
        select(MealEntry)
        .where(MealEntry.id == entry.id)
        .options(selectinload(MealEntry.items).selectinload(MealItem.food))
    )
    return _entry_to_out(entry)


@router.get("/", response_model=list[MealEntryOut])
def list_meals(
    date: date_type,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[MealEntryOut]:
    entries = db.scalars(
        select(MealEntry)
        .where(MealEntry.user_id == current_user.id, MealEntry.date == date)
        .options(selectinload(MealEntry.items).selectinload(MealItem.food))
        .order_by(MealEntry.id.desc())
    ).all()
    return [_entry_to_out(e) for e in entries]


@router.delete("/{meal_id}")
def delete_meal(
    meal_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict[str, str]:
    entry = db.scalar(
        select(MealEntry).where(MealEntry.id == meal_id, MealEntry.user_id == current_user.id)
    )
    if not entry:
        raise NotFoundError("Meal entry not found")
    db.delete(entry)
    db.commit()
    return {"status": "deleted"}

