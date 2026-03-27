#!/bin/bash
# SUPAPOWAI — Push to GitHub
# Run this script from the SUPAPOWAI folder on your local machine
# Prerequisites: git installed, authenticated with GitHub (gh auth or SSH key)

set -e

echo "🔥 SUPAPOWAI — Pushing to GitHub..."

# Initialize git if needed
if [ ! -d ".git" ]; then
  git init
  git config user.email "remco.vroom@monks.com"
  git config user.name "REMgm"
fi

# Add remote if not present
if ! git remote | grep -q origin; then
  git remote add origin https://github.com/REMgm/SUPAPOWAI.git
fi

# Stage everything
git add -A

# Commit (only if there are changes)
git diff --cached --quiet 2>/dev/null || git commit -m "Initial SUPAPOWAI platform site"

# Rename branch to 8NTIC and force push (overwrites the .gitkeep placeholder)
git branch -M 8NTIC
git push -u origin 8NTIC --force

echo ""
echo "⚡ Done! Code pushed to https://github.com/REMgm/SUPAPOWAI"
echo "🚀 Vercel will auto-deploy to: https://supapowai.vercel.app"
echo ""
