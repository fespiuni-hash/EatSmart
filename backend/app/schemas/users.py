from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    daily_calorie_goal: int = Field(default=2000, ge=800, le=10000)
    height: int | None = Field(default=None, ge=50, le=300)
    weight: int | None = Field(default=None, ge=20, le=600)
    goal: str | None = Field(default=None, max_length=50)


class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    daily_calorie_goal: int
    height: int | None = None
    weight: int | None = None
    goal: str | None = None

    model_config = {"from_attributes": True}

