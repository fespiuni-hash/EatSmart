from sqlalchemy import ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base


class MealItem(Base):
    __tablename__ = "meal_items"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    meal_entry_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("meal_entries.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    food_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("foods.id", ondelete="RESTRICT"), nullable=False, index=True
    )
    quantity_grams: Mapped[int] = mapped_column(Integer, nullable=False)

    meal_entry = relationship("MealEntry", back_populates="items")
    food = relationship("Food", back_populates="meal_items")

