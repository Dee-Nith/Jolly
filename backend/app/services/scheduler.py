"""
Job Scraping Scheduler
Handles automated job scraping on a schedule
"""

import asyncio
import logging
from datetime import datetime, timedelta
from typing import List

from app.services.job_scraper import job_scraper
from app.core.config import settings

logger = logging.getLogger(__name__)


class JobScrapingScheduler:
    """Scheduler for automated job scraping"""
    
    def __init__(self):
        self.is_running = False
        self.scraping_interval = 3600  # 1 hour in seconds
        self.last_scrape_time = None
        
    async def start_scheduler(self):
        """Start the job scraping scheduler"""
        if self.is_running:
            logger.warning("Scheduler is already running")
            return
            
        self.is_running = True
        logger.info("Starting job scraping scheduler")
        
        # Run initial scrape
        await self.scrape_jobs()
        
        # Start periodic scraping
        while self.is_running:
            try:
                await asyncio.sleep(self.scraping_interval)
                if self.is_running:
                    await self.scrape_jobs()
            except Exception as e:
                logger.error(f"Error in scheduler loop: {e}")
                await asyncio.sleep(60)  # Wait 1 minute before retrying
                
    async def stop_scheduler(self):
        """Stop the job scraping scheduler"""
        self.is_running = False
        logger.info("Stopping job scraping scheduler")
        
    async def scrape_jobs(self):
        """Run a single job scraping cycle"""
        try:
            logger.info("Starting job scraping cycle")
            start_time = datetime.now()
            
            # Scrape jobs from all sources
            jobs = await job_scraper.scrape_all_sources()
            
            # Save to database
            saved_count = await job_scraper.save_jobs_to_database(jobs)
            
            self.last_scrape_time = datetime.now()
            duration = (self.last_scrape_time - start_time).total_seconds()
            
            logger.info(f"Job scraping cycle completed. Scraped {len(jobs)} jobs, saved {saved_count} new jobs. Duration: {duration:.2f}s")
            
        except Exception as e:
            logger.error(f"Error in job scraping cycle: {e}")
            
    async def run_immediate_scrape(self) -> dict:
        """Run an immediate job scrape (for manual triggers)"""
        try:
            logger.info("Running immediate job scrape")
            start_time = datetime.now()
            
            jobs = await job_scraper.scrape_all_sources()
            saved_count = await job_scraper.save_jobs_to_database(jobs)
            
            duration = (datetime.now() - start_time).total_seconds()
            
            return {
                "success": True,
                "jobs_scraped": len(jobs),
                "jobs_saved": saved_count,
                "duration_seconds": duration,
                "timestamp": datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error in immediate job scrape: {e}")
            return {
                "success": False,
                "error": str(e),
                "timestamp": datetime.now().isoformat()
            }
            
    def get_status(self) -> dict:
        """Get scheduler status"""
        return {
            "is_running": self.is_running,
            "last_scrape_time": self.last_scrape_time.isoformat() if self.last_scrape_time else None,
            "scraping_interval_seconds": self.scraping_interval,
            "next_scrape_in_seconds": self._get_next_scrape_time()
        }
        
    def _get_next_scrape_time(self) -> int:
        """Get seconds until next scrape"""
        if not self.last_scrape_time:
            return 0
            
        next_scrape = self.last_scrape_time + timedelta(seconds=self.scraping_interval)
        now = datetime.now()
        
        if next_scrape <= now:
            return 0
        else:
            return int((next_scrape - now).total_seconds())


# Global scheduler instance
job_scheduler = JobScrapingScheduler()
