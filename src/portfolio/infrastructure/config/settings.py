from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str
    anthropic_api_key: str
    daily_message_limit: int = 50
    nudge_threshold: int = 4
    session_hard_stop: int = 6
    jd_eval_cap: int = 2
    jun_email: str = "junielgarcia.03@gmail.com"
    jun_linkedin: str = "https://www.linkedin.com/in/juniel-garcia-2a12751b2"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )


settings = Settings()