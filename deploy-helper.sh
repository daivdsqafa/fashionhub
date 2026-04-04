#!/usr/bin/env bash
set -euo pipefail
# deploy-helper.sh — script to run on the server inside APP_PATH
# Usage on server: ./deploy-helper.sh

cd "$(dirname "$0")" || exit 1
APP_DIR="$(pwd)"

if [ -f "$APP_DIR/.env.prod" ]; then
  echo "Loading environment from .env.prod (exporting non-comment lines)..."
  # shellcheck disable=SC2046
  export $(grep -v '^[[:space:]]*#' .env.prod | xargs)
fi

echo "Pulling latest images..."
docker-compose pull

echo "Starting containers..."
docker-compose up -d --remove-orphans

echo "Cleaning up unused images..."
docker image prune -af || true

echo "Deployment complete. Current containers:"
docker-compose ps
