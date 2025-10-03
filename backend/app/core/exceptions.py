"""
Custom exceptions for Jolyo API
"""

from fastapi import HTTPException
from typing import Optional, Any, Dict


class JolyoException(HTTPException):
    """Base exception for Jolyo API"""
    
    def __init__(
        self,
        status_code: int,
        detail: str,
        error_code: Optional[str] = None,
        headers: Optional[Dict[str, Any]] = None
    ):
        super().__init__(status_code=status_code, detail=detail, headers=headers)
        self.error_code = error_code


class ValidationError(JolyoException):
    """Validation error exception"""
    
    def __init__(self, detail: str, error_code: str = "VALIDATION_ERROR"):
        super().__init__(status_code=422, detail=detail, error_code=error_code)


class AuthenticationError(JolyoException):
    """Authentication error exception"""
    
    def __init__(self, detail: str = "Authentication failed", error_code: str = "AUTH_ERROR"):
        super().__init__(status_code=401, detail=detail, error_code=error_code)


class AuthorizationError(JolyoException):
    """Authorization error exception"""
    
    def __init__(self, detail: str = "Insufficient permissions", error_code: str = "AUTHZ_ERROR"):
        super().__init__(status_code=403, detail=detail, error_code=error_code)


class NotFoundError(JolyoException):
    """Resource not found exception"""
    
    def __init__(self, detail: str = "Resource not found", error_code: str = "NOT_FOUND"):
        super().__init__(status_code=404, detail=detail, error_code=error_code)


class ConflictError(JolyoException):
    """Resource conflict exception"""
    
    def __init__(self, detail: str = "Resource conflict", error_code: str = "CONFLICT"):
        super().__init__(status_code=409, detail=detail, error_code=error_code)


class RateLimitError(JolyoException):
    """Rate limit exceeded exception"""
    
    def __init__(self, detail: str = "Rate limit exceeded", error_code: str = "RATE_LIMIT"):
        super().__init__(status_code=429, detail=detail, error_code=error_code)


class ExternalServiceError(JolyoException):
    """External service error exception"""
    
    def __init__(self, detail: str = "External service error", error_code: str = "EXTERNAL_SERVICE_ERROR"):
        super().__init__(status_code=502, detail=detail, error_code=error_code)


class AIProcessingError(JolyoException):
    """AI processing error exception"""
    
    def __init__(self, detail: str = "AI processing failed", error_code: str = "AI_ERROR"):
        super().__init__(status_code=500, detail=detail, error_code=error_code)


class JobScrapingError(JolyoException):
    """Job scraping error exception"""
    
    def __init__(self, detail: str = "Job scraping failed", error_code: str = "SCRAPING_ERROR"):
        super().__init__(status_code=500, detail=detail, error_code=error_code)


class PortfolioError(JolyoException):
    """Portfolio processing error exception"""
    
    def __init__(self, detail: str = "Portfolio processing failed", error_code: str = "PORTFOLIO_ERROR"):
        super().__init__(status_code=500, detail=detail, error_code=error_code)

