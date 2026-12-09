#!/bin/sh
# Rebuild css/tailwind.css after changing utility classes in index.html or js/.
cd "$(dirname "$0")/.."
npx --yes tailwindcss@3.4.17 -c tailwind.config.js -i css/tailwind.src.css -o css/tailwind.css --minify
