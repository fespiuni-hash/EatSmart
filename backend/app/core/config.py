from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "EatSmart"
    api_v1_prefix: str = ""

    database_url: str = "postgresql+psycopg://eatsmart:eatsmart@localhost:5432/eatsmart"

    jwt_secret_key: str = "CHANGE_ME"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24

    openai_api_key: str | None = None
    openai_model: str = "gpt-4o-mini"


settings = Settings()

