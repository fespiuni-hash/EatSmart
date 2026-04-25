import json

from openai import OpenAI
from pydantic import TypeAdapter

from app.core.config import settings
from app.core.exceptions import ValidationError
from app.schemas.meals import MealParsedItem


SYSTEM_PROMPT = (
    "You are a nutrition expert. Parse the meal description and return ONLY "
    "a JSON array with this structure: "
    "[{food_name, estimated_grams, calories, protein_g, carbs_g, fat_g}] "
    "Be realistic with portion sizes. No explanation, only JSON."
)


_items_adapter = TypeAdapter(list[MealParsedItem])


def parse_meal_text(raw_text: str) -> list[MealParsedItem]:
    if not settings.openai_api_key:
        raise ValidationError("OPENAI_API_KEY is not set")

    client = OpenAI(api_key=settings.openai_api_key)
    completion = client.chat.completions.create(
        model=settings.openai_model,
        temperature=0.2,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": raw_text},
        ],
    )
    content = completion.choices[0].message.content or ""
    try:
        data = json.loads(content)
    except json.JSONDecodeError as exc:
        raise ValidationError("AI response was not valid JSON") from exc

    try:
        items = _items_adapter.validate_python(data)
    except Exception as exc:
        raise ValidationError("AI response JSON did not match schema") from exc

    if not items:
        raise ValidationError("AI returned empty result")
    return items

