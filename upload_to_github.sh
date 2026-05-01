#!/bin/bash
cd f:/Miniproject-main || exit
git config --global --add safe.directory F:/Miniproject-main
echo "==================================================="
echo "  Uploading Project to GitHub"
echo "==================================================="
echo ""

echo "[1/6] Initializing Git repository..."
git init
echo ""

echo "[2/6] Adding all files..."
git add .
echo ""

echo "[3/6] Committing files..."
git commit -m "Initial commit for Tax Assistance Website"
echo ""

echo "[4/6] Setting main branch..."
git branch -M main
echo ""

echo "[5/6] Linking to GitHub repository..."
git remote add origin https://github.com/HarshalSukale/Tax-assistance-website.git
echo ""

echo "[6/6] Pushing code to GitHub..."
git push -u origin main
echo ""

echo "==================================================="
echo "  Done! If you didn't see any errors above, "
echo "  your code is now live on GitHub!"
echo "==================================================="
read -p "Press Enter to exit..."
