#!/usr/bin/env bash
set -euo pipefail
PORT="${1:-3000}"
ngrok http "$PORT" --log=stdout
