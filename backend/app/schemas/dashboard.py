from pydantic import BaseModel


class DashboardToday(BaseModel):
    date: str
    calorie_goal: int
    calories_consumed: float
    protein_g: float
    carbs_g: float
    fat_g: float

