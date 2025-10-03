#!/bin/bash

# Jolyo Setup Script
# This script sets up the development environment for Jolyo

set -e

echo "🚀 Setting up Jolyo development environment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_requirements() {
    print_status "Checking system requirements..."
    
    # Check for Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
        exit 1
    fi
    
    # Check for Python
    if ! command -v python3 &> /dev/null; then
        print_error "Python 3 is not installed. Please install Python 3.11+ from https://python.org/"
        exit 1
    fi
    
    # Check for Docker
    if ! command -v docker &> /dev/null; then
        print_warning "Docker is not installed. You'll need Docker for running the full stack."
    fi
    
    # Check for Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        print_warning "Docker Compose is not installed. You'll need it for running the full stack."
    fi
    
    print_success "System requirements check completed"
}

# Install frontend dependencies
setup_frontend() {
    print_status "Setting up frontend..."
    
    cd frontend
    
    # Install dependencies
    print_status "Installing frontend dependencies..."
    npm install
    
    # Create environment file if it doesn't exist
    if [ ! -f .env.local ]; then
        print_status "Creating frontend environment file..."
        cp env.example .env.local
        print_warning "Please update .env.local with your API keys and configuration"
    fi
    
    cd ..
    print_success "Frontend setup completed"
}

# Install backend dependencies
setup_backend() {
    print_status "Setting up backend..."
    
    cd backend
    
    # Create virtual environment if it doesn't exist
    if [ ! -d "venv" ]; then
        print_status "Creating Python virtual environment..."
        python3 -m venv venv
    fi
    
    # Activate virtual environment
    print_status "Activating virtual environment..."
    source venv/bin/activate
    
    # Install dependencies
    print_status "Installing backend dependencies..."
    pip install --upgrade pip
    pip install -r requirements.txt
    
    # Create environment file if it doesn't exist
    if [ ! -f .env ]; then
        print_status "Creating backend environment file..."
        cat > .env << EOF
# Database
DATABASE_URL=postgresql://jolyo:jolyo123@localhost:5432/jolyo_db

# Redis
REDIS_URL=redis://localhost:6379

# Elasticsearch
ELASTICSEARCH_URL=http://localhost:9200

# API Keys (replace with your actual keys)
OPENAI_API_KEY=your-openai-api-key-here
LINKEDIN_CLIENT_ID=your-linkedin-client-id
LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
SENDGRID_API_KEY=your-sendgrid-api-key

# Security
SECRET_KEY=your-secret-key-change-in-production

# Environment
ENVIRONMENT=development
DEBUG=true
EOF
        print_warning "Please update .env with your actual API keys and configuration"
    fi
    
    cd ..
    print_success "Backend setup completed"
}

# Setup database
setup_database() {
    print_status "Setting up database..."
    
    # Check if Docker is running
    if ! docker info &> /dev/null; then
        print_warning "Docker is not running. Please start Docker and run this script again."
        return
    fi
    
    # Start database services
    print_status "Starting database services with Docker Compose..."
    docker-compose up -d postgres redis elasticsearch
    
    # Wait for services to be ready
    print_status "Waiting for services to be ready..."
    sleep 10
    
    # Run database migrations
    print_status "Running database migrations..."
    cd backend
    source venv/bin/activate
    # alembic upgrade head
    cd ..
    
    print_success "Database setup completed"
}

# Setup shared dependencies
setup_shared() {
    print_status "Setting up shared dependencies..."
    
    # Install root dependencies
    npm install
    
    print_success "Shared dependencies setup completed"
}

# Main setup function
main() {
    echo "🎯 Welcome to Jolyo Setup!"
    echo "=========================="
    echo ""
    
    check_requirements
    setup_shared
    setup_frontend
    setup_backend
    setup_database
    
    echo ""
    echo "🎉 Setup completed successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Update your API keys in backend/.env and frontend/.env.local"
    echo "2. Start the development servers:"
    echo "   - Frontend: cd frontend && npm run dev"
    echo "   - Backend: cd backend && source venv/bin/activate && uvicorn app.main:app --reload"
    echo "   - Or use: npm run dev (from root directory)"
    echo "3. Visit http://localhost:3000 to see the frontend"
    echo "4. Visit http://localhost:8000/docs to see the API documentation"
    echo ""
    echo "Happy coding! 🚀"
}

# Run main function
main "$@"

