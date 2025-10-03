'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { 
  Play, 
  Pause, 
  RefreshCw, 
  Database, 
  Globe, 
  Building2, 
  Shield,
  BarChart3,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react'
import Navigation from '@/components/layout/Navigation'

interface ScrapingStatus {
  is_running: boolean
  last_scrape_time: string | null
  scraping_interval_seconds: number
  next_scrape_in_seconds: number
}

interface ScrapingResult {
  success: boolean
  jobs_scraped: number
  jobs_saved: number
  duration_seconds: number
  timestamp: string
  error?: string
}

export default function ScrapingAdminPage() {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState<ScrapingStatus | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [lastResult, setLastResult] = useState<ScrapingResult | null>(null)

  useEffect(() => {
    fetchUserData()
    fetchStatus()
  }, [])

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch('http://localhost:8000/api/v1/users/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setUser(data)
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
    }
  }

  const fetchStatus = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch('http://localhost:8000/api/v1/scraping/scrape/status', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setStatus(data.status)
      }
    } catch (error) {
      console.error('Error fetching status:', error)
    }
  }

  const startScraping = async () => {
    setIsLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch('http://localhost:8000/api/v1/scraping/scrape/start', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        await fetchStatus()
      }
    } catch (error) {
      console.error('Error starting scraping:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const stopScraping = async () => {
    setIsLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch('http://localhost:8000/api/v1/scraping/scrape/stop', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        await fetchStatus()
      }
    } catch (error) {
      console.error('Error stopping scraping:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const runImmediateScrape = async () => {
    setIsLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch('http://localhost:8000/api/v1/scraping/scrape/run', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setLastResult({
          success: true,
          jobs_scraped: data.jobs_scraped,
          jobs_saved: data.jobs_saved,
          duration_seconds: data.duration_seconds,
          timestamp: data.timestamp
        })
        await fetchStatus()
      }
    } catch (error) {
      console.error('Error running immediate scrape:', error)
      setLastResult({
        success: false,
        jobs_scraped: 0,
        jobs_saved: 0,
        duration_seconds: 0,
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const generateMockJobs = async () => {
    setIsLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await fetch('http://localhost:8000/api/v1/scraping/scrape/mock?count=50', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setLastResult({
          success: true,
          jobs_scraped: data.jobs_generated,
          jobs_saved: data.jobs_saved,
          duration_seconds: 0,
          timestamp: new Date().toISOString()
        })
      }
    } catch (error) {
      console.error('Error generating mock jobs:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never'
    return new Date(dateString).toLocaleString()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100">
      <Navigation user={user} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Scraping Admin</h1>
            <p className="text-gray-600">Manage automated job scraping from various sources</p>
          </div>

          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Status</p>
                  <p className={`text-2xl font-bold ${status?.is_running ? 'text-green-600' : 'text-gray-400'}`}>
                    {status?.is_running ? 'Running' : 'Stopped'}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${status?.is_running ? 'bg-green-100' : 'bg-gray-100'}`}>
                  {status?.is_running ? (
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  ) : (
                    <Pause className="h-6 w-6 text-gray-400" />
                  )}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Last Scrape</p>
                  <p className="text-sm text-gray-900">{formatDate(status?.last_scrape_time)}</p>
                </div>
                <div className="p-3 rounded-full bg-blue-100">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Interval</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {status ? formatTime(status.scraping_interval_seconds) : '--'}
                  </p>
                </div>
                <div className="p-3 rounded-full bg-purple-100">
                  <RefreshCw className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Next Scrape</p>
                  <p className="text-sm text-gray-900">
                    {status ? formatTime(status.next_scrape_in_seconds) : '--'}
                  </p>
                </div>
                <div className="p-3 rounded-full bg-orange-100">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Control Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Scheduler Controls</h3>
              
              <div className="space-y-4">
                <div className="flex space-x-3">
                  <button
                    onClick={startScraping}
                    disabled={isLoading || status?.is_running}
                    className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                    <span>Start Scheduler</span>
                  </button>
                  
                  <button
                    onClick={stopScraping}
                    disabled={isLoading || !status?.is_running}
                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <Pause className="h-4 w-4" />
                    <span>Stop Scheduler</span>
                  </button>
                </div>

                <button
                  onClick={runImmediateScrape}
                  disabled={isLoading}
                  className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <RefreshCw className="h-4 w-4" />
                  )}
                  <span>Run Immediate Scrape</span>
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Sources</h3>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Globe className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">LinkedIn</p>
                    <p className="text-sm text-gray-600">Professional job listings</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Building2 className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900">Company Pages</p>
                    <p className="text-sm text-gray-600">Google, Microsoft, Apple, Meta, Amazon</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Shield className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-900">UK Government</p>
                    <p className="text-sm text-gray-600">Civil Service jobs</p>
                  </div>
                </div>
              </div>

              <button
                onClick={generateMockJobs}
                disabled={isLoading}
                className="w-full mt-4 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Database className="h-4 w-4" />
                )}
                <span>Generate Mock Jobs (50)</span>
              </button>
            </motion.div>
          </div>

          {/* Last Result */}
          {lastResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Last Scraping Result</h3>
              
              <div className={`p-4 rounded-lg ${lastResult.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  {lastResult.success ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-600" />
                  )}
                  <span className={`font-medium ${lastResult.success ? 'text-green-800' : 'text-red-800'}`}>
                    {lastResult.success ? 'Success' : 'Failed'}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Jobs Scraped</p>
                    <p className="font-semibold text-gray-900">{lastResult.jobs_scraped}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Jobs Saved</p>
                    <p className="font-semibold text-gray-900">{lastResult.jobs_saved}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Duration</p>
                    <p className="font-semibold text-gray-900">{lastResult.duration_seconds.toFixed(2)}s</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Timestamp</p>
                    <p className="font-semibold text-gray-900">{formatDate(lastResult.timestamp)}</p>
                  </div>
                </div>
                
                {lastResult.error && (
                  <div className="mt-3 p-3 bg-red-100 rounded-lg">
                    <p className="text-sm text-red-800">{lastResult.error}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
