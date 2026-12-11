#!/bin/sh
# Configuracion en tiempo de ejecucion: el front lee /assets/config.json al iniciar.
cat > /usr/share/nginx/html/assets/config.json <<EOF
{
  "apiUrl": "${API_URL:-http://localhost:8080}",
  "appName": "${APP_NAME:-App}"
}
EOF