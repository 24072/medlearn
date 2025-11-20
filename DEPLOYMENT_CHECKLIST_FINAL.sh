#!/usr/bin/env bash

# MEDLEARN DEPLOYMENT VERIFICATION CHECKLIST
# Run this script to verify your deployment is ready
# Usage: bash DEPLOYMENT_CHECKLIST.sh

echo ""
echo "========================================"
echo "  🚀 MEDLEARN DEPLOYMENT CHECKLIST"
echo "========================================"
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check functions
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1 exists"
        return 0
    else
        echo -e "${RED}✗${NC} $1 missing"
        return 1
    fi
}

check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1/ exists"
        return 0
    else
        echo -e "${RED}✗${NC} $1/ missing"
        return 1
    fi
}

echo "📂 PROJECT STRUCTURE"
echo "==================="
check_dir "backend"
check_dir "frontend"
check_dir "docker"
check_dir "docs"
echo ""

echo "📄 KEY FILES"
echo "============"
check_file "README.md"
check_file "render.yaml"
check_file "backend/Procfile"
check_file "backend/package.json"
check_file "frontend/package.json"
check_file "backend/.env"
check_file "frontend/.env.local"
echo ""

echo "📚 DOCUMENTATION"
echo "==============="
check_file "DEPLOYMENT_STATUS.md"
check_file "DEPLOYMENT_INSTRUCTIONS.md"
check_file "DEPLOYMENT_READY.md"
check_file "QUICK_DEPLOYMENT.md"
check_file "RENDER_DEPLOYMENT.md"
echo ""

echo "🔧 BACKEND SETUP"
echo "==============="
if [ -f "backend/.env" ]; then
    echo -e "${GREEN}✓${NC} backend/.env exists"
    if grep -q "MONGO_URI=" "backend/.env"; then
        echo -e "${GREEN}✓${NC} MONGO_URI configured"
    else
        echo -e "${YELLOW}⚠${NC} MONGO_URI not set (do this next)"
    fi
    if grep -q "JWT_SECRET=" "backend/.env"; then
        echo -e "${GREEN}✓${NC} JWT_SECRET configured"
    else
        echo -e "${YELLOW}⚠${NC} JWT_SECRET not set"
    fi
else
    echo -e "${RED}✗${NC} backend/.env missing"
fi
echo ""

echo "🎨 FRONTEND SETUP"
echo "================="
if [ -f "frontend/.env.local" ]; then
    echo -e "${GREEN}✓${NC} frontend/.env.local exists"
    if grep -q "VITE_API_URL=" "frontend/.env.local"; then
        echo -e "${GREEN}✓${NC} VITE_API_URL configured"
    else
        echo -e "${YELLOW}⚠${NC} VITE_API_URL not set"
    fi
else
    echo -e "${RED}✗${NC} frontend/.env.local missing"
fi
echo ""

echo "📦 DEPENDENCIES"
echo "==============="
if [ -f "backend/package.json" ]; then
    echo -e "${GREEN}✓${NC} backend/package.json exists"
else
    echo -e "${RED}✗${NC} backend/package.json missing"
fi
if [ -f "frontend/package.json" ]; then
    echo -e "${GREEN}✓${NC} frontend/package.json exists"
else
    echo -e "${RED}✗${NC} frontend/package.json missing"
fi
echo ""

echo "🔑 REQUIRED API KEYS"
echo "===================="
echo "Verify you have keys from:"
echo "  [ ] Stripe (https://stripe.com)"
echo "  [ ] OpenAI (https://platform.openai.com)"
echo "  [ ] SendGrid (https://sendgrid.com)"
echo "  [ ] Twilio (https://twilio.com)"
echo "  [ ] Firebase (https://firebase.google.com)"
echo "  [ ] Google OAuth (https://console.cloud.google.com)"
echo "  [ ] MongoDB Atlas (https://mongodb.com/cloud/atlas)"
echo ""

echo "☁️  DEPLOYMENT TARGETS"
echo "===================="
echo "Plan to deploy to:"
echo "  [ ] GitHub repository created"
echo "  [ ] MongoDB Atlas cluster ready"
echo "  [ ] Render account created (https://render.com)"
echo ""

echo "✅ NEXT ACTIONS"
echo "==============="
echo ""
echo "1️⃣  Read DEPLOYMENT_STATUS.md for overview"
echo "2️⃣  Follow DEPLOYMENT_INSTRUCTIONS.md step-by-step"
echo "3️⃣  Push to GitHub (5 minutes)"
echo "4️⃣  Setup MongoDB Atlas (5 minutes)"
echo "5️⃣  Collect API keys from 6 services (10 minutes)"
echo "6️⃣  Deploy backend to Render (10 minutes)"
echo "7️⃣  Deploy frontend to Render (10 minutes)"
echo "8️⃣  Verify deployment (5 minutes)"
echo "9️⃣  Update webhook URLs (5 minutes)"
echo ""
echo "⏱️  Estimated total time: 50 minutes"
echo ""

echo "========================================"
echo "  Ready to deploy? Follow the guide! 🚀"
echo "========================================"
echo ""
