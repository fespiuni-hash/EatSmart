from datetime import date

from pydantic import BaseModel, Field

from app.models.meal_entry import MealType


class MealCreate(BaseModel):
    raw_text_input: str = Field(min_length=3, max_length=2000)
    meal_type: MealType
    date: date


class MealParsedItem(BaseModel):
    food_name: str = Field(min_length=1, max_length=255)
    estimated_grams: int = Field(ge=1, le=5000)
    calories: float = Field(ge=0)
    protein_g: float = Field(ge=0)
    carbs_g: float = Field(ge=0)
    fat_g: float = Field(ge=0)


class MealParseResult(BaseModel):
    items: list[MealParsedItem]


class MealItemOut(BaseModel):
    id: int
    food_id: int
    food_name: str
    quantity_grams: int
    calories: float
    protein_g: float
    carbs_g: float
    fat_g: float


class MealEntryOut(BaseModel):
    id: int
    date: date
    meal_type: MealType
    raw_text_input: str
    items: list[MealItemOut]
    totals: dict[str, float]

