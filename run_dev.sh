#!/usr/bin/env bash
set -euo pipefail

root_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"

case "${1:-}" in
    "")
        workflow="$root_dir/scripts/workflows/start_dev_servers.sh"
        ;;
    --build)
        workflow="$root_dir/scripts/workflows/build.sh"
        if [[ ! -x "$workflow" ]]; then
            echo "The build workflow is not available yet." >&2
            exit 1
        fi
        ;;
    *)
        echo "Usage: $0 [--build]" >&2
        exit 2
        ;;
esac

"$root_dir/scripts/core/sync_deps.sh"
exec "$workflow"
