"""
Job Scraping Service
Scrapes jobs from various sources including LinkedIn, company career pages, and government job boards
"""

import asyncio
import json
import re
import time
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager
from fake_useragent import UserAgent

from app.core.config import settings
from app.models.job import Job
from app.core.database import SessionLocal


class JobScraper:
    """Main job scraping service"""
    
    def __init__(self):
        self.ua = UserAgent()
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': self.ua.random,
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.5',
            'Accept-Encoding': 'gzip, deflate',
            'Connection': 'keep-alive',
        })
        
    def get_chrome_driver(self, headless: bool = True):
        """Get Chrome WebDriver with proper configuration"""
        chrome_options = Options()
        if headless:
            chrome_options.add_argument("--headless")
        chrome_options.add_argument("--no-sandbox")
        chrome_options.add_argument("--disable-dev-shm-usage")
        chrome_options.add_argument("--disable-gpu")
        chrome_options.add_argument("--window-size=1920,1080")
        chrome_options.add_argument(f"--user-agent={self.ua.random}")
        chrome_options.add_argument("--disable-blink-features=AutomationControlled")
        chrome_options.add_experimental_option("excludeSwitches", ["enable-automation"])
        chrome_options.add_experimental_option('useAutomationExtension', False)
        
        driver = webdriver.Chrome(
            service=webdriver.chrome.service.Service(ChromeDriverManager().install()),
            options=chrome_options
        )
        driver.execute_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
        return driver

    # -----------------------------
    # Real ATS scrapers (no API key)
    # -----------------------------
    def scrape_greenhouse(self, company_slug: str) -> List[Dict[str, Any]]:
        """Scrape jobs from Greenhouse public board JSON.

        Greenhouse exposes a public JSON feed at:
        https://boards.greenhouse.io/{company_slug}/embed/job_board?for={company_slug}
        """
        jobs: List[Dict[str, Any]] = []
        try:
            url = f"https://boards.greenhouse.io/{company_slug}/embed/job_board?for={company_slug}"
            resp = self.session.get(url, timeout=30)
            resp.raise_for_status()
            data = resp.json()
            for dept in data.get("departments", []):
                for posting in dept.get("jobs", []):
                    jobs.append({
                        "title": posting.get("title", "N/A"),
                        "company": company_slug.capitalize(),
                        "location": posting.get("location", {}).get("name", "N/A"),
                        "description": "See job page for full description",
                        "salary": None,
                        "source": "Greenhouse",
                        "url": posting.get("absolute_url") or posting.get("url"),
                        "scraped_at": datetime.now().isoformat(),
                    })
        except Exception as e:
            print(f"Greenhouse scrape failed for {company_slug}: {e}")
        return jobs

    def scrape_lever(self, company_slug: str) -> List[Dict[str, Any]]:
        """Scrape jobs from Lever public JSON.

        Lever exposes: https://jobs.lever.co/{company_slug}.json
        """
        jobs: List[Dict[str, Any]] = []
        try:
            url = f"https://jobs.lever.co/{company_slug}.json"
            resp = self.session.get(url, timeout=30)
            if resp.status_code == 404:
                return jobs
            resp.raise_for_status()
            data = resp.json()
            for posting in data:
                jobs.append({
                    "title": posting.get("text", "N/A"),
                    "company": company_slug.capitalize(),
                    "location": (posting.get("categories", {}) or {}).get("location", "N/A"),
                    "description": "See job page for full description",
                    "salary": None,
                    "source": "Lever",
                    "url": posting.get("hostedUrl") or posting.get("applyUrl"),
                    "scraped_at": datetime.now().isoformat(),
                })
        except Exception as e:
            print(f"Lever scrape failed for {company_slug}: {e}")
        return jobs

    def scrape_smartrecruiters(self, company_slug: str) -> List[Dict[str, Any]]:
        """Scrape SmartRecruiters public API.

        API: https://api.smartrecruiters.com/v1/companies/{company_slug}/postings
        """
        jobs: List[Dict[str, Any]] = []
        try:
            url = f"https://api.smartrecruiters.com/v1/companies/{company_slug}/postings"
            page = 0
            while True:
                resp = self.session.get(url, params={"limit": 100, "offset": page * 100}, timeout=30)
                if resp.status_code == 404:
                    break
                resp.raise_for_status()
                data = resp.json()
                postings = data.get("content", [])
                if not postings:
                    break
                for p in postings:
                    jobs.append({
                        "title": p.get("name", "N/A"),
                        "company": company_slug.capitalize(),
                        "location": ((p.get("location") or {}).get("city") or "") or "N/A",
                        "description": p.get("jobAd", {}).get("sections", {}).get("jobDescription", {}).get("text", "See job page for full description"),
                        "salary": None,
                        "source": "SmartRecruiters",
                        "url": p.get("applyUrl") or p.get("ref") or p.get("id"),
                        "scraped_at": datetime.now().isoformat(),
                    })
                page += 1
        except Exception as e:
            print(f"SmartRecruiters scrape failed for {company_slug}: {e}")
        return jobs

    async def scrape_real_ats(self, greenhouse: List[str], lever: List[str], smart: List[str]) -> List[Dict[str, Any]]:
        """Scrape from ATS sources only (no mocks)."""
        all_jobs: List[Dict[str, Any]] = []
        # Greenhouse
        for slug in greenhouse:
            all_jobs.extend(self.scrape_greenhouse(slug))
        # Lever
        for slug in lever:
            all_jobs.extend(self.scrape_lever(slug))
        # SmartRecruiters
        for slug in smart:
            all_jobs.extend(self.scrape_smartrecruiters(slug))
        return all_jobs

    async def scrape_linkedin_jobs(self, keywords: List[str] = None, location: str = "United Kingdom") -> List[Dict[str, Any]]:
        """Scrape jobs from LinkedIn"""
        if not keywords:
            keywords = ["software engineer", "data scientist", "product manager", "designer", "developer"]
        
        jobs = []
        driver = None
        
        try:
            driver = self.get_chrome_driver()
            
            for keyword in keywords:
                # LinkedIn job search URL
                search_url = f"https://www.linkedin.com/jobs/search/?keywords={keyword}&location={location}&f_TPR=r86400"  # Last 24 hours
                
                driver.get(search_url)
                time.sleep(3)
                
                # Scroll to load more jobs
                for _ in range(3):
                    driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
                    time.sleep(2)
                
                # Find job cards
                job_cards = driver.find_elements(By.CSS_SELECTOR, ".jobs-search-results__list-item")
                
                for card in job_cards:
                    try:
                        job_data = self._extract_linkedin_job(card, driver)
                        if job_data:
                            jobs.append(job_data)
                    except Exception as e:
                        print(f"Error extracting LinkedIn job: {e}")
                        continue
                        
        except Exception as e:
            print(f"Error scraping LinkedIn: {e}")
        finally:
            if driver:
                driver.quit()
                
        return jobs

    def _extract_linkedin_job(self, card, driver) -> Optional[Dict[str, Any]]:
        """Extract job data from LinkedIn job card"""
        try:
            # Click on job card to get full details
            card.click()
            time.sleep(2)
            
            # Extract basic info
            title_elem = card.find_element(By.CSS_SELECTOR, ".job-card-list__title")
            title = title_elem.text.strip()
            
            company_elem = card.find_element(By.CSS_SELECTOR, ".job-card-container__company-name")
            company = company_elem.text.strip()
            
            location_elem = card.find_element(By.CSS_SELECTOR, ".job-card-container__metadata-item")
            location = location_elem.text.strip()
            
            # Try to get job description from the detail view
            try:
                desc_elem = driver.find_element(By.CSS_SELECTOR, ".jobs-description-content__text")
                description = desc_elem.text.strip()
            except:
                description = "Job description not available"
            
            # Extract salary if available
            salary = None
            try:
                salary_elem = driver.find_element(By.CSS_SELECTOR, ".job-details-jobs-unified-top-card__job-salary")
                salary = salary_elem.text.strip()
            except:
                pass
            
            return {
                "title": title,
                "company": company,
                "location": location,
                "description": description,
                "salary": salary,
                "source": "LinkedIn",
                "url": driver.current_url,
                "scraped_at": datetime.now().isoformat()
            }
            
        except Exception as e:
            print(f"Error extracting LinkedIn job details: {e}")
            return None

    async def scrape_company_career_pages(self) -> List[Dict[str, Any]]:
        """Scrape jobs from major company career pages"""
        companies = [
            {
                "name": "Google",
                "url": "https://careers.google.com/jobs/results/",
                "scraper": self._scrape_google_jobs
            },
            {
                "name": "Microsoft",
                "url": "https://careers.microsoft.com/us/en/search-results",
                "scraper": self._scrape_microsoft_jobs
            },
            {
                "name": "Apple",
                "url": "https://jobs.apple.com/en-us/search",
                "scraper": self._scrape_apple_jobs
            },
            {
                "name": "Meta",
                "url": "https://www.metacareers.com/jobs/",
                "scraper": self._scrape_meta_jobs
            },
            {
                "name": "Amazon",
                "url": "https://www.amazon.jobs/en/search",
                "scraper": self._scrape_amazon_jobs
            }
        ]
        
        all_jobs = []
        
        for company in companies:
            try:
                jobs = await company["scraper"](company["url"])
                all_jobs.extend(jobs)
                print(f"Scraped {len(jobs)} jobs from {company['name']}")
            except Exception as e:
                print(f"Error scraping {company['name']}: {e}")
                
        return all_jobs

    async def _scrape_google_jobs(self, url: str) -> List[Dict[str, Any]]:
        """Scrape Google jobs"""
        jobs = []
        driver = None
        
        try:
            driver = self.get_chrome_driver()
            driver.get(url)
            time.sleep(3)
            
            # Google uses dynamic loading, so we need to scroll
            for _ in range(5):
                driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
                time.sleep(2)
            
            # Find job elements
            job_elements = driver.find_elements(By.CSS_SELECTOR, "[data-test-id='job-card']")
            
            for element in job_elements:
                try:
                    title = element.find_element(By.CSS_SELECTOR, "h3").text.strip()
                    company = "Google"
                    location = element.find_element(By.CSS_SELECTOR, "[data-test-id='job-location']").text.strip()
                    
                    # Click to get description
                    element.click()
                    time.sleep(1)
                    
                    try:
                        desc_elem = driver.find_element(By.CSS_SELECTOR, "[data-test-id='job-description']")
                        description = desc_elem.text.strip()
                    except:
                        description = "Job description not available"
                    
                    jobs.append({
                        "title": title,
                        "company": company,
                        "location": location,
                        "description": description,
                        "source": "Google Careers",
                        "url": driver.current_url,
                        "scraped_at": datetime.now().isoformat()
                    })
                except Exception as e:
                    print(f"Error extracting Google job: {e}")
                    continue
                    
        except Exception as e:
            print(f"Error scraping Google jobs: {e}")
        finally:
            if driver:
                driver.quit()
                
        return jobs

    async def _scrape_microsoft_jobs(self, url: str) -> List[Dict[str, Any]]:
        """Scrape Microsoft jobs"""
        jobs = []
        
        try:
            response = self.session.get(url)
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Find job listings
            job_elements = soup.find_all('div', class_='job-result')
            
            for element in job_elements:
                try:
                    title_elem = element.find('h3', class_='job-title')
                    title = title_elem.text.strip() if title_elem else "N/A"
                    
                    company = "Microsoft"
                    
                    location_elem = element.find('span', class_='job-location')
                    location = location_elem.text.strip() if location_elem else "N/A"
                    
                    desc_elem = element.find('div', class_='job-description')
                    description = desc_elem.text.strip() if desc_elem else "Job description not available"
                    
                    link_elem = element.find('a', href=True)
                    job_url = urljoin(url, link_elem['href']) if link_elem else url
                    
                    jobs.append({
                        "title": title,
                        "company": company,
                        "location": location,
                        "description": description,
                        "source": "Microsoft Careers",
                        "url": job_url,
                        "scraped_at": datetime.now().isoformat()
                    })
                except Exception as e:
                    print(f"Error extracting Microsoft job: {e}")
                    continue
                    
        except Exception as e:
            print(f"Error scraping Microsoft jobs: {e}")
            
        return jobs

    async def _scrape_apple_jobs(self, url: str) -> List[Dict[str, Any]]:
        """Scrape Apple jobs"""
        jobs = []
        driver = None
        
        try:
            driver = self.get_chrome_driver()
            driver.get(url)
            time.sleep(3)
            
            # Apple uses dynamic content
            for _ in range(3):
                driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
                time.sleep(2)
            
            # Find job elements
            job_elements = driver.find_elements(By.CSS_SELECTOR, ".table-row")
            
            for element in job_elements:
                try:
                    title_elem = element.find_element(By.CSS_SELECTOR, ".table-col-title")
                    title = title_elem.text.strip()
                    
                    company = "Apple"
                    
                    location_elem = element.find_element(By.CSS_SELECTOR, ".table-col-location")
                    location = location_elem.text.strip()
                    
                    # Get job URL
                    link_elem = element.find_element(By.CSS_SELECTOR, "a")
                    job_url = link_elem.get_attribute('href')
                    
                    jobs.append({
                        "title": title,
                        "company": company,
                        "location": location,
                        "description": "Job description available on Apple website",
                        "source": "Apple Careers",
                        "url": job_url,
                        "scraped_at": datetime.now().isoformat()
                    })
                except Exception as e:
                    print(f"Error extracting Apple job: {e}")
                    continue
                    
        except Exception as e:
            print(f"Error scraping Apple jobs: {e}")
        finally:
            if driver:
                driver.quit()
                
        return jobs

    async def _scrape_meta_jobs(self, url: str) -> List[Dict[str, Any]]:
        """Scrape Meta jobs"""
        jobs = []
        
        try:
            response = self.session.get(url)
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Find job listings
            job_elements = soup.find_all('div', class_='job-result')
            
            for element in job_elements:
                try:
                    title_elem = element.find('h3')
                    title = title_elem.text.strip() if title_elem else "N/A"
                    
                    company = "Meta"
                    
                    location_elem = element.find('span', class_='location')
                    location = location_elem.text.strip() if location_elem else "N/A"
                    
                    desc_elem = element.find('div', class_='description')
                    description = desc_elem.text.strip() if desc_elem else "Job description not available"
                    
                    link_elem = element.find('a', href=True)
                    job_url = urljoin(url, link_elem['href']) if link_elem else url
                    
                    jobs.append({
                        "title": title,
                        "company": company,
                        "location": location,
                        "description": description,
                        "source": "Meta Careers",
                        "url": job_url,
                        "scraped_at": datetime.now().isoformat()
                    })
                except Exception as e:
                    print(f"Error extracting Meta job: {e}")
                    continue
                    
        except Exception as e:
            print(f"Error scraping Meta jobs: {e}")
            
        return jobs

    async def _scrape_amazon_jobs(self, url: str) -> List[Dict[str, Any]]:
        """Scrape Amazon jobs"""
        jobs = []
        driver = None
        
        try:
            driver = self.get_chrome_driver()
            driver.get(url)
            time.sleep(3)
            
            # Amazon uses dynamic loading
            for _ in range(3):
                driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
                time.sleep(2)
            
            # Find job elements
            job_elements = driver.find_elements(By.CSS_SELECTOR, ".job-tile")
            
            for element in job_elements:
                try:
                    title_elem = element.find_element(By.CSS_SELECTOR, ".job-title")
                    title = title_elem.text.strip()
                    
                    company = "Amazon"
                    
                    location_elem = element.find_element(By.CSS_SELECTOR, ".job-location")
                    location = location_elem.text.strip()
                    
                    # Get job URL
                    link_elem = element.find_element(By.CSS_SELECTOR, "a")
                    job_url = link_elem.get_attribute('href')
                    
                    jobs.append({
                        "title": title,
                        "company": company,
                        "location": location,
                        "description": "Job description available on Amazon website",
                        "source": "Amazon Jobs",
                        "url": job_url,
                        "scraped_at": datetime.now().isoformat()
                    })
                except Exception as e:
                    print(f"Error extracting Amazon job: {e}")
                    continue
                    
        except Exception as e:
            print(f"Error scraping Amazon jobs: {e}")
        finally:
            if driver:
                driver.quit()
                
        return jobs

    async def scrape_uk_government_jobs(self) -> List[Dict[str, Any]]:
        """Scrape UK government jobs from Civil Service Jobs"""
        jobs = []
        
        try:
            # Civil Service Jobs API endpoint
            api_url = "https://www.civilservicejobs.service.gov.uk/csr/api/csr/search"
            
            # Search for tech-related roles
            search_params = {
                "keywords": "software engineer,data scientist,product manager,developer,designer",
                "location": "United Kingdom",
                "department": "",
                "profession": "",
                "grade": "",
                "employment": "",
                "workingPattern": "",
                "page": 1,
                "pageSize": 50
            }
            
            response = self.session.get(api_url, params=search_params)
            data = response.json()
            
            for job_data in data.get('jobs', []):
                jobs.append({
                    "title": job_data.get('title', 'N/A'),
                    "company": job_data.get('department', 'UK Government'),
                    "location": job_data.get('location', 'United Kingdom'),
                    "description": job_data.get('description', 'Job description not available'),
                    "salary": job_data.get('salary', 'Competitive'),
                    "source": "UK Civil Service Jobs",
                    "url": f"https://www.civilservicejobs.service.gov.uk/csr/jobs.cgi?jcode={job_data.get('jcode', '')}",
                    "scraped_at": datetime.now().isoformat()
                })
                
        except Exception as e:
            print(f"Error scraping UK government jobs: {e}")
            
        return jobs

    async def scrape_all_sources(self) -> List[Dict[str, Any]]:
        """Scrape jobs from all sources"""
        all_jobs = []
        
        print("Starting job scraping from all sources...")
        
        # Scrape LinkedIn
        print("Scraping LinkedIn...")
        linkedin_jobs = await self.scrape_linkedin_jobs()
        all_jobs.extend(linkedin_jobs)
        print(f"Found {len(linkedin_jobs)} jobs from LinkedIn")
        
        # Scrape company career pages
        print("Scraping company career pages...")
        company_jobs = await self.scrape_company_career_pages()
        all_jobs.extend(company_jobs)
        print(f"Found {len(company_jobs)} jobs from company pages")
        
        # Scrape UK government jobs
        print("Scraping UK government jobs...")
        gov_jobs = await self.scrape_uk_government_jobs()
        all_jobs.extend(gov_jobs)
        print(f"Found {len(gov_jobs)} jobs from UK government")
        
        print(f"Total jobs scraped: {len(all_jobs)}")
        return all_jobs

    async def save_jobs_to_database(self, jobs: List[Dict[str, Any]]) -> int:
        """Save scraped jobs to database"""
        db = SessionLocal()
        saved_count = 0
        
        try:
            for job_data in jobs:
                # Check if job already exists
                existing_job = db.query(Job).filter(
                    Job.title == job_data['title'],
                    Job.company == job_data['company'],
                    Job.location == job_data['location']
                ).first()
                
                if not existing_job:
                    # Create new job
                    job = Job(
                        title=job_data['title'],
                        company=job_data['company'],
                        location=job_data['location'],
                        description=job_data['description'],
                        requirements=job_data.get('requirements', ''),
                        salary_min=self._extract_salary_min(job_data.get('salary', '')),
                        salary_max=self._extract_salary_max(job_data.get('salary', '')),
                        is_active=True
                    )
                    
                    db.add(job)
                    saved_count += 1
                    
            db.commit()
            print(f"Saved {saved_count} new jobs to database")
            
        except Exception as e:
            print(f"Error saving jobs to database: {e}")
            db.rollback()
        finally:
            db.close()
            
        return saved_count

    def _extract_salary_min(self, salary_str: str) -> Optional[int]:
        """Extract minimum salary from salary string"""
        if not salary_str:
            return None
            
        # Look for salary ranges like "£50,000 - £70,000"
        match = re.search(r'£?(\d{1,3}(?:,\d{3})*)', salary_str.replace(',', ''))
        if match:
            return int(match.group(1))
        return None

    def _extract_salary_max(self, salary_str: str) -> Optional[int]:
        """Extract maximum salary from salary string"""
        if not salary_str:
            return None
            
        # Look for salary ranges like "£50,000 - £70,000"
        matches = re.findall(r'£?(\d{1,3}(?:,\d{3})*)', salary_str.replace(',', ''))
        if len(matches) >= 2:
            return int(matches[1])
        return None


# Global scraper instance
job_scraper = JobScraper()
