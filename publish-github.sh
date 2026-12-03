#!/usr/bin/env bash
set -euo pipefail

# Script Publish Website One Vision ke GitHub & GitHub Pages
# Cara pakai:
#   chmod +x publish-github.sh
#   ./publish-github.sh https://github.com/USERNAME/NAMA-REPO.git

REPO_URL="${1:-}"
COMMIT_MSG="${2:-Publish website One Vision}"

if ! command -v git >/dev/null 2>&1; then
  echo "Error: git belum terpasang di perangkat Anda."
  exit 1
fi

if [ ! -d ".git" ]; then
  echo "Menginisialisasi repository git pada branch main..."
  git init -b main
else
  CURRENT_BRANCH="$(git rev-parse --abbrev-ref HEAD)"
  if [ "$CURRENT_BRANCH" != "main" ]; then
    git branch -M main
  fi
fi

if [ -n "$REPO_URL" ]; then
  if git remote get-url origin >/dev/null 2>&1; then
    git remote set-url origin "$REPO_URL"
  else
    git remote add origin "$REPO_URL"
  fi
elif ! git remote get-url origin >/dev/null 2>&1; then
  read -r -p "Masukkan URL repository GitHub (contoh: https://github.com/username/one-vision.git): " INPUT_URL
  if [ -z "$INPUT_URL" ]; then
    echo "Error: URL repository GitHub wajib diisi."
    exit 1
  fi
  git remote add origin "$INPUT_URL"
fi

echo "Memeriksa build aplikasi sebelum push..."
npm run lint
npm run build

echo "Menambahkan file dan membuat commit..."
git add -A
if git diff --cached --quiet; then
  echo "Tidak ada perubahan baru untuk di-commit."
else
  git commit -m "$COMMIT_MSG"
fi

echo "Mengunggah ke GitHub branch main..."
git push -u origin main

echo ""
echo "Selesai! Langkah terakhir di GitHub:"
echo "1. Buka repository GitHub Anda -> Settings -> Pages."
echo "2. Pada bagian 'Build and deployment' -> Source, pilih 'GitHub Actions'."
echo "3. Tunggu workflow 'Publish One Vision ke GitHub Pages' selesai (~1 menit), lalu buka link GitHub Pages Anda."
