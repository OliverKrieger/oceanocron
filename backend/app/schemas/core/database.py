from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy.engine import URL, make_url


class DatabaseSettings(BaseSettings):
    """Immutable database configuration, usable without application settings."""

    model_config = SettingsConfigDict(
        frozen=True,
        env_file=".backend.env",
        env_file_encoding="utf-8",
        env_nested_delimiter="__",
        extra="ignore",
    )

    connection_url: str = "postgresql+psycopg://postgres@localhost:5432/oceanocron"

    def sqlalchemy_url(self) -> URL:
        """Select psycopg for both standard and SQLAlchemy PostgreSQL URLs."""
        url = make_url(self.connection_url)
        if url.drivername not in {"postgres", "postgresql", "postgresql+psycopg"}:
            raise ValueError("CONNECTION_URL must be a PostgreSQL URL for psycopg")
        return url.set(drivername="postgresql+psycopg")
