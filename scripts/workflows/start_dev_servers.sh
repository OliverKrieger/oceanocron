#!/usr/bin/env bash
set -euo pipefail
set -m

root_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)"
backend_pid=
frontend_pid=

cleanup() {
    local pid
    for pid in "$frontend_pid" "$backend_pid"; do
        if [[ -n "$pid" ]]; then
            kill -TERM -- "-$pid" 2>/dev/null || true
        fi
    done
    wait || true
}

trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

export APP_NAME="${APP_NAME:-Oceanocron}"
export CONNECTION_URL="${CONNECTION_URL:-postgresql+psycopg://oceanocron_user:oceanocron_pw@127.0.0.1:5432/oceanocron_db}"

(
    cd -- "$root_dir/backend"
    export DEBUG="${OCEANOCRON_DEBUG:-false}"
    exec uv run --no-sync uvicorn main:app --app-dir app --reload --port 8000
) &
backend_pid=$!

deadline=$((SECONDS + 30))
until curl --noproxy '*' --fail --silent --max-time 1 http://127.0.0.1:8000/api/health >/dev/null; do
    if ! kill -0 "$backend_pid" 2>/dev/null || (( SECONDS >= deadline )); then
        echo "The backend did not become ready on port 8000." >&2
        exit 1
    fi
    sleep 0.25
done

(
    cd -- "$root_dir/frontend"
    exec npm run dev
) &
frontend_pid=$!

wait -n
