#!/bin/bash

# Jolyo Development Server Startup Script

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null; then
        return 0
    else
        return 1
    fi
}

# Function to start services
start_services() {
    print_status "Starting Jolyo development environment..."
    
    # Check if Docker is running
    if ! docker info &> /dev/null; then
        print_error "Docker is not running. Please start Docker first."
        exit 1
    fi
    
    # Start database services
    print_status "Starting database services..."
    docker-compose up -d postgres redis elasticsearch minio
    
    # Wait for services to be ready
    print_status "Waiting for services to be ready..."
    sleep 15
    
    # Check if services are running
    if check_port 5432; then
        print_success "PostgreSQL is running on port 5432"
    else
        print_error "PostgreSQL failed to start"
        exit 1
    fi
    
    if check_port 6379; then
        print_success "Redis is running on port 6379"
    else
        print_error "Redis failed to start"
        exit 1
    fi
    
    if check_port 9200; then
        print_success "Elasticsearch is running on port 9200"
    else
        print_error "Elasticsearch failed to start"
        exit 1
    fi
    
    if check_port 9000; then
        print_success "MinIO is running on port 9000"
    else
        print_error "MinIO failed to start"
        exit 1
    fi
}

# Function to start backend
start_backend() {
    print_status "Starting backend server..."
    
    cd backend
    
    # Activate virtual environment
    if [ -d "venv" ]; then
        source venv/bin/activate
    else
        print_error "Virtual environment not found. Please run setup.sh first."
        exit 1
    fi
    
    # Start backend server
    uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
    BACKEND_PID=$!
    
    # Wait for backend to start
    sleep 5
    
    if check_port 8000; then
        print_success "Backend server is running on http://localhost:8000"
    else
        print_error "Backend server failed to start"
        kill $BACKEND_PID 2>/dev/null || true
        exit 1
    fi
    
    cd ..
}

# Function to start frontend
start_frontend() {
    print_status "Starting frontend server..."
    
    cd frontend
    
    # Start frontend server
    npm run dev &
    FRONTEND_PID=$!
    
    # Wait for frontend to start
    sleep 10
    
    if check_port 3000; then
        print_success "Frontend server is running on http://localhost:3000"
    else
        print_error "Frontend server failed to start"
        kill $FRONTEND_PID 2>/dev/null || true
        exit 1
    fi
    
    cd ..
}

# Function to handle cleanup on exit
cleanup() {
    print_status "Shutting down services..."
    
    # Kill background processes
    if [ ! -z "$BACKEND_PID" ]; then
        kill $BACKEND_PID 2>/dev/null || true
    fi
    
    if [ ! -z "$FRONTEND_PID" ]; then
        kill $FRONTEND_PID 2>/dev/null || true
    fi
    
    # Stop Docker services
    docker-compose down
    
    print_success "All services stopped"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Main execution
main() {
    echo "🚀 Starting Jolyo Development Environment"
    echo "========================================"
    echo ""
    
    start_services
    start_backend
    start_frontend
    
    echo ""
    echo "🎉 Jolyo is now running!"
    echo ""
    echo "Frontend: http://localhost:3000"
    echo "Backend API: http://localhost:8000"
    echo "API Docs: http://localhost:8000/docs"
    echo "MinIO Console: http://localhost:9001"
    echo ""
    echo "Press Ctrl+C to stop all services"
    echo ""
    
    # Wait for user to stop
    wait
}

# Run main function
main "$@"

