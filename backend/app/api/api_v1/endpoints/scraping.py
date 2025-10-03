"""
Job Scraping API Endpoints
"""

from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from typing import Any, Dict

from app.core.database import get_db
from app.services.scheduler import job_scheduler
from app.services.job_scraper import job_scraper
from app.services.mock_job_scraper import mock_job_scraper
from app.services.auth_service import AuthService

router = APIRouter()
auth_service = AuthService()


@router.post("/scrape/start")
async def start_job_scraping(
    background_tasks: BackgroundTasks,
    current_user: dict = Depends(auth_service.get_current_user)
) -> Dict[str, Any]:
    """
    Start automated job scraping scheduler
    """
    try:
        if job_scheduler.is_running:
            return {
                "message": "Job scraping scheduler is already running",
                "status": "running"
            }
        
        # Start scheduler in background
        background_tasks.add_task(job_scheduler.start_scheduler)
        
        return {
            "message": "Job scraping scheduler started successfully",
            "status": "started"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error starting job scraping: {str(e)}")


@router.post("/scrape/stop")
async def stop_job_scraping(
    current_user: dict = Depends(auth_service.get_current_user)
) -> Dict[str, Any]:
    """
    Stop automated job scraping scheduler
    """
    try:
        await job_scheduler.stop_scheduler()
        
        return {
            "message": "Job scraping scheduler stopped successfully",
            "status": "stopped"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error stopping job scraping: {str(e)}")


@router.post("/scrape/run")
async def run_immediate_scrape(
    current_user: dict = Depends(auth_service.get_current_user)
) -> Dict[str, Any]:
    """
    Run an immediate job scraping cycle
    """
    try:
        result = await job_scheduler.run_immediate_scrape()
        
        if result["success"]:
            return {
                "message": "Job scraping completed successfully",
                "jobs_scraped": result["jobs_scraped"],
                "jobs_saved": result["jobs_saved"],
                "duration_seconds": result["duration_seconds"],
                "timestamp": result["timestamp"]
            }
        else:
            raise HTTPException(status_code=500, detail=f"Job scraping failed: {result['error']}")
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error running job scraping: {str(e)}")


@router.get("/scrape/status")
async def get_scraping_status(
    current_user: dict = Depends(auth_service.get_current_user)
) -> Dict[str, Any]:
    """
    Get job scraping scheduler status
    """
    try:
        status = job_scheduler.get_status()
        return {
            "message": "Scraping status retrieved successfully",
            "status": status
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error getting scraping status: {str(e)}")


@router.post("/scrape/linkedin")
async def scrape_linkedin_jobs(
    keywords: str = "software engineer,data scientist,product manager",
    location: str = "United Kingdom",
    current_user: dict = Depends(auth_service.get_current_user)
) -> Dict[str, Any]:
    """
    Scrape jobs specifically from LinkedIn
    """
    try:
        keyword_list = [k.strip() for k in keywords.split(",")]
        jobs = await job_scraper.scrape_linkedin_jobs(keyword_list, location)
        saved_count = await job_scraper.save_jobs_to_database(jobs)
        
        return {
            "message": "LinkedIn job scraping completed",
            "jobs_scraped": len(jobs),
            "jobs_saved": saved_count,
            "keywords": keyword_list,
            "location": location
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error scraping LinkedIn jobs: {str(e)}")


@router.post("/scrape/companies")
async def scrape_company_jobs(
    current_user: dict = Depends(auth_service.get_current_user)
) -> Dict[str, Any]:
    """
    Scrape jobs from major company career pages
    """
    try:
        jobs = await job_scraper.scrape_company_career_pages()
        saved_count = await job_scraper.save_jobs_to_database(jobs)
        
        return {
            "message": "Company job scraping completed",
            "jobs_scraped": len(jobs),
            "jobs_saved": saved_count
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error scraping company jobs: {str(e)}")


@router.post("/scrape/government")
async def scrape_government_jobs(
    current_user: dict = Depends(auth_service.get_current_user)
) -> Dict[str, Any]:
    """
    Scrape jobs from UK government job boards
    """
    try:
        jobs = await job_scraper.scrape_uk_government_jobs()
        saved_count = await job_scraper.save_jobs_to_database(jobs)
        
        return {
            "message": "Government job scraping completed",
            "jobs_scraped": len(jobs),
            "jobs_saved": saved_count
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error scraping government jobs: {str(e)}")


@router.get("/scrape/sources")
async def get_scraping_sources(
    current_user: dict = Depends(auth_service.get_current_user)
) -> Dict[str, Any]:
    """
    Get list of available job scraping sources
    """
    sources = [
        {
            "name": "LinkedIn",
            "description": "Professional job listings from LinkedIn",
            "endpoint": "/api/v1/scraping/linkedin",
            "keywords_supported": True,
            "location_supported": True
        },
        {
            "name": "Company Career Pages",
            "description": "Direct job listings from major tech companies",
            "endpoint": "/api/v1/scraping/companies",
            "companies": ["Google", "Microsoft", "Apple", "Meta", "Amazon"]
        },
        {
            "name": "UK Government Jobs",
            "description": "Civil Service and government job opportunities",
            "endpoint": "/api/v1/scraping/government",
            "location": "United Kingdom"
        }
    ]
    
    return {
        "message": "Available scraping sources",
        "sources": sources,
        "total_sources": len(sources)
    }


@router.post("/scrape/mock")
async def scrape_mock_jobs(
    count: int = 50,
    current_user: dict = Depends(auth_service.get_current_user)
) -> Dict[str, Any]:
    """
    Generate and save mock job data for testing
    """
    try:
        saved_count = await mock_job_scraper.save_mock_jobs_to_database(count)
        
        return {
            "message": "Mock job generation completed",
            "jobs_generated": count,
            "jobs_saved": saved_count,
            "note": "This generates realistic sample data for testing purposes"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating mock jobs: {str(e)}")


@router.post("/scrape/real")
async def scrape_real_ats(
    greenhouse: str = "stripe,coinbase,robinhood,doordash,datadog,canva,snowflake,airbnb",
    lever: str = "vercel,notion,linear,openai,palantir,invitae,scaleai,figma",
    smart: str = "bolt,doitintl,contentful,ingka,spotify",
    current_user: dict = Depends(auth_service.get_current_user)
) -> Dict[str, Any]:
    """
    Scrape real jobs from ATS sources only (Greenhouse, Lever, SmartRecruiters).
    Provide comma-separated slugs per source if you want to override defaults.
    """
    try:
        gh_list = [s.strip() for s in greenhouse.split(',') if s.strip()]
        lv_list = [s.strip() for s in lever.split(',') if s.strip()]
        sm_list = [s.strip() for s in smart.split(',') if s.strip()]

        jobs = await job_scraper.scrape_real_ats(gh_list, lv_list, sm_list)
        saved = await job_scraper.save_jobs_to_database(jobs)

        return {
            "message": "ATS scraping completed",
            "jobs_scraped": len(jobs),
            "jobs_saved": saved,
            "sources": {
                "greenhouse": gh_list,
                "lever": lv_list,
                "smartrecruiters": sm_list,
            },
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error scraping ATS sources: {str(e)}")
