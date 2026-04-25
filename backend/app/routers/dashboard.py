from datetime import date

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.db import get_db
from app.deps import get_current_user
from app.models.meal_entry import MealEntry
from app.models.meal_item import MealItem
from app.models.user import User
from app.schemas.dashboard import DashboardToday
from app.services.meals import compute_item_macros


router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("/today", response_model=DashboardToday)
def dashboard_today(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> DashboardToday:
    today = date.today()
    entries = db.scalars(
        select(MealEntry)
        .where(MealEntry.user_id == current_user.id, MealEntry.date == today)
        .options(selectinload(MealEntry.items).selectinload(MealItem.food))
    ).all()

    totals = {"calories": 0.0, "protein_g": 0.0, "carbs_g": 0.0, "fat_g": 0.0}
    for entry in entries:
        for item in entry.items:
            macros = compute_item_macros(item.food, item.quantity_grams)
            totals["calories"] += float(macros["calories"])
            totals["protein_g"] += float(macros["protein_g"])
            totals["carbs_g"] += float(macros["carbs_g"])
            totals["fat_g"] += float(macros["fat_g"])

    return DashboardToday(
        date=today.isoformat(),
        calorie_goal=current_user.daily_calorie_goal,
        calories_consumed=totals["calories"],
        protein_g=totals["protein_g"],
        carbs_g=totals["carbs_g"],
        fat_g=totals["fat_g"],
    )

