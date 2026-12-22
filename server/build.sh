#!/usr/bin/env bash
set -o errexit

uv sync --frozen --no-dev

uv run python manage.py collectstatic --no-input

uv run manage.py migrate

uv run manage.py populate