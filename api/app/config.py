from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    extractor_type: str = "heuristic"
    api_key: str = "supersecret"

    class Config:
        env_file = ".env"

settings = Settings()
