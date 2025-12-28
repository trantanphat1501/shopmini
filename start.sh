#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

PROJECT_DIR="/Users/tanphat/Downloads/do_an"

echo -e "${BLUE}🚀 Starting E-commerce Application${NC}"
echo ""

# Check if PostgreSQL is running
echo -e "${YELLOW}Checking PostgreSQL...${NC}"
if ! brew services list | grep -q "postgresql@15.*started"; then
    echo -e "${RED}PostgreSQL not running. Starting...${NC}"
    brew services start postgresql@15
    sleep 2
fi

# Check if port 8888 is in use
if lsof -Pi :8888 -sTCP:LISTEN -t >/dev/null ; then
    echo -e "${YELLOW}Killing process on port 8888...${NC}"
    lsof -ti :8888 | xargs kill -9 2>/dev/null
    sleep 2
fi

# Check if port 5175 is in use
if lsof -Pi :5175 -sTCP:LISTEN -t >/dev/null ; then
    echo -e "${YELLOW}Killing process on port 5175...${NC}"
    lsof -ti :5175 | xargs kill -9 2>/dev/null
    sleep 2
fi

cd "$PROJECT_DIR"

echo ""
echo -e "${BLUE}════════════════════════════════════════${NC}"
echo -e "${GREEN}Backend: http://localhost:8888${NC}"
echo -e "${GREEN}Frontend: http://localhost:5175${NC}"
echo -e "${BLUE}════════════════════════════════════════${NC}"
echo ""

# Start backend
echo -e "${YELLOW}Starting backend...${NC}"
cd "$PROJECT_DIR/be" && pnpm dev > /tmp/backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}Backend PID: $BACKEND_PID${NC}"

sleep 5

# Start frontend
echo -e "${YELLOW}Starting frontend...${NC}"
cd "$PROJECT_DIR/fe" && pnpm dev > /tmp/frontend.log 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}Frontend PID: $FRONTEND_PID${NC}"

echo ""
echo -e "${GREEN}✅ Both servers running!${NC}"
echo -e "${YELLOW}📝 Open your browser to: http://localhost:5175${NC}"
echo -e "${YELLOW}📧 Admin Email: admin@example.com${NC}"
echo -e "${YELLOW}🔑 Admin Password: Admin@123${NC}"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop all servers${NC}"
echo ""

# Function to handle cleanup
cleanup() {
    echo -e "${YELLOW}\n\nStopping servers...${NC}"
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    wait $BACKEND_PID 2>/dev/null
    wait $FRONTEND_PID 2>/dev/null
    echo -e "${GREEN}Servers stopped${NC}"
    exit 0
}

trap cleanup SIGINT SIGTERM

# Wait for both processes
wait
