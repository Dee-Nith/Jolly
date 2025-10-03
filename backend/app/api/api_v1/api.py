"""
Main API router for Jolyo v1
"""

from fastapi import APIRouter

from app.api.api_v1.endpoints import (
    auth,
    users,
    jobs,
    applications,
    portfolio,
    networking,
    analytics,
    ai,
    integrations,
    scraping,
)

api_router = APIRouter()

# Include all endpoint routers
api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(jobs.router, prefix="/jobs", tags=["jobs"])
api_router.include_router(applications.router, prefix="/applications", tags=["applications"])
api_router.include_router(portfolio.router, prefix="/portfolio", tags=["portfolio"])
api_router.include_router(networking.router, prefix="/networking", tags=["networking"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["analytics"])
api_router.include_router(ai.router, prefix="/ai", tags=["ai"])
api_router.include_router(integrations.router, prefix="/integrations", tags=["integrations"])
api_router.include_router(scraping.router, prefix="/scraping", tags=["job-scraping"])

