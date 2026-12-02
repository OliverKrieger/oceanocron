#!/usr/bin/env bash
set -euo pipefail

root_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)"
cache_dir="$root_dir/.dev-cache"
mkdir -p -- "$cache_dir"

lock_hash() {
    sha256sum < "$1" | cut -d ' ' -f 1
}

sync_if_changed() {
    local project_dir="$1" lockfile="$2" deps_dir="$3"
    shift 3
    local hash_file="$cache_dir/$lockfile.sha256"
    local current_hash updated_hash temporary_file

    cd -- "$root_dir/$project_dir"
    current_hash="$(lock_hash "$lockfile")"
    if [[ -d "$deps_dir" && -f "$hash_file" && "$(< "$hash_file")" == "$current_hash" ]]; then
        return
    fi

    "$@"
    updated_hash="$(lock_hash "$lockfile")"
    temporary_file="$(mktemp "$hash_file.XXXXXX")"
    printf '%s\n' "$updated_hash" > "$temporary_file"
    mv -f -- "$temporary_file" "$hash_file"
}

sync_if_changed backend uv.lock .venv uv sync
sync_if_changed frontend package-lock.json node_modules npm install
