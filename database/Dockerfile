FROM python:3.13-slim

COPY --from=ghcr.io/astral-sh/uv:0.12.17 /uv /usr/local/bin/uv

WORKDIR /backend
COPY backend/pyproject.toml backend/uv.lock ./
RUN uv sync --locked --no-dev --no-install-project --python 3.13

ENV PATH="/backend/.venv/bin:$PATH" PYTHONPATH="/backend"
COPY backend/app ./app
COPY database /database

ENTRYPOINT ["python", "/database/db_init_orchestrator.py"]
