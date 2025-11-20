#!/bin/bash

# MedLearn Deployment Checklist
# Run this script to verify everything is ready for production deployment

echo "================================"
echo "MedLearn Deployment Checklist"
echo "================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

check_item() {
  local item=$1
  local status=$2
  if [ "$status" == "✓" ]; then
    echo -e "${GREEN}✓${NC} $item"
  else
    echo -e "${RED}✗${NC} $item"
  fi
}

echo "📋 BACKEND REQUIREMENTS"
echo "---"

# Check Node.js
if command -v node &> /dev/null; then
  NODE_VERSION=$(node -v)
  check_item "Node.js installed ($NODE_VERSION)" "✓"
else
  check_item "Node.js installed" "✗"
fi

# Check npm
if command -v npm &> /dev/null; then
  check_item "npm installed" "✓"
else
  check_item "npm installed" "✗"
fi

# Check backend dependencies
if [ -d "backend/node_modules" ]; then
  check_item "Backend dependencies installed" "✓"
else
  check_item "Backend dependencies installed" "✗"
fi

# Check .env file
if [ -f "backend/.env" ]; then
  check_item "Backend .env file exists" "✓"
else
  check_item "Backend .env file exists" "✗"
fi

echo ""
echo "📦 FRONTEND REQUIREMENTS"
echo "---"

# Check frontend dependencies
if [ -d "frontend/node_modules" ]; then
  check_item "Frontend dependencies installed" "✓"
else
  check_item "Frontend dependencies installed" "✗"
fi

# Check frontend build
if [ -d "frontend/dist" ]; then
  check_item "Frontend build exists" "✓"
else
  echo -e "${YELLOW}⚠${NC} Frontend build doesn't exist (run: cd frontend && npm run build)"
fi

echo ""
echo "🔐 ENVIRONMENT VARIABLES"
echo "---"

# Check critical env vars
required_vars=(
  "MONGODB_URI"
  "JWT_SECRET"
  "GOOGLE_CLIENT_ID"
  "STRIPE_SECRET_KEY"
  "RAZORPAY_KEY_ID"
  "OPENAI_API_KEY"
  "SENDGRID_API_KEY"
)

for var in "${required_vars[@]}"; do
  if grep -q "^$var=" backend/.env; then
    check_item "$var configured" "✓"
  else
    check_item "$var configured" "✗"
  fi
done

echo ""
echo "📊 DATABASE"
echo "---"

# Check MongoDB connection
echo "Checking MongoDB connection..."
# This would require actually testing the connection
check_item "MongoDB Atlas cluster created" "⚠"
check_item "Database user credentials ready" "⚠"
check_item "IP whitelist configured in MongoDB Atlas" "⚠"

echo ""
echo "🚀 DEPLOYMENT PLATFORMS"
echo "---"

check_item "GitHub repository created" "⚠"
check_item "Code pushed to GitHub" "⚠"
check_item "Render.com account created" "⚠"

echo ""
echo "🔗 API KEYS & CREDENTIALS"
echo "---"

check_item "Stripe API keys obtained" "⚠"
check_item "Razorpay API keys obtained" "⚠"
check_item "OpenAI API key obtained" "⚠"
check_item "SendGrid API key obtained" "⚠"
check_item "Twilio credentials obtained" "⚠"
check_item "Firebase credentials obtained" "⚠"
check_item "Google OAuth credentials obtained" "⚠"

echo ""
echo "✅ DEPLOYMENT STEPS"
echo "---"
echo "1. Commit all changes: git add . && git commit -m 'Ready for deployment'"
echo "2. Push to GitHub: git push origin main"
echo "3. Go to https://render.com/dashboard"
echo "4. Create new Web Service for backend"
echo "5. Connect GitHub repository and configure"
echo "6. Add all environment variables"
echo "7. Deploy!"
echo "8. Create new Static Site for frontend"
echo "9. Build and deploy frontend"
echo "10. Test all features"
echo ""

echo "================================"
echo "For detailed instructions, see:"
echo "- RENDER_DEPLOYMENT.md"
echo "- docs/DEPLOYMENT.md"
echo "================================"
