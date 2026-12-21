from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "Fluengo API"
    cors_origins: list[str] = ["http://localhost:3000", "http://localhost:8081"]
    log_level: str = "INFO"
    database_url: str = "postgresql+psycopg://fluengo:fluengo@localhost:5432/fluengo"
    # From the Clerk dashboard (API keys). Required: the API won't start without it.
    clerk_secret_key: SecretStr


settings = Settings()
