#!/usr/bin/env bash
# Запуск игры для компьютера и iPhone в одной Wi-Fi сети.
set -euo pipefail
cd "$(dirname "$0")"
PORT="${PORT:-4173}"

if ! curl -sf -o /dev/null "http://127.0.0.1:$PORT/index.html"; then
  nohup python3 -m http.server "$PORT" --bind 0.0.0.0 >/tmp/grafin-tidy-server.log 2>&1 &
  sleep 1
fi

IP=$(ip -4 route get 1.1.1.1 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i=="src"){print $(i+1); exit}}' || true)
echo "Компьютер: http://localhost:$PORT/"
if [ -n "${IP:-}" ]; then
  LAN="http://$IP:$PORT/"
  echo "iPhone (та же Wi-Fi): $LAN"
  if command -v qrencode >/dev/null 2>&1; then
    qrencode -t ansiutf8 -m 1 "$LAN"
  fi
  echo "На iPhone: откройте ссылку в Safari → «Поделиться» → «На экран „Домой“»."
fi
