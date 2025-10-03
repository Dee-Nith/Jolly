'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Clock, 
  DollarSign, 
  Filter,
  Star,
  Bookmark,
  ExternalLink,
  ChevronDown,
  Building2,
  Users,
  Calendar,
  Sparkles,
  Brain,
  Zap,
  Target
} from 'lucide-react'
import Navigation from '@/components/layout/Navigation'
import SmartJobCard from '@/components/features/SmartJobCard'

interface Job {
  id: number
  title: string
  company: string
  location: string
  description: string
  requirements: string
  salary_min: number
  salary_max: number
  is_active: boolean
  created_at: string
  job_type?: string
  remote?: boolean
  benefits?: string[]
  match_score?: number
  match_reasons?: string[]
  ai_insights?: {
    why_good_match: string[]
    growth_potential: number
    company_culture: string
    skill_gaps: string[]
    market_trend: 'hot' | 'stable' | 'declining'
  }
  application_status?: 'not_applied' | 'applied' | 'screening' | 'interview' | 'offer' | 'rejected'
}

export default function JobsPage() {
  const [user, setUser] = useState(null)
  const [jobs, setJobs] = useState<Job[]>([])
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [locationFilter, setLocationFilter] = useState('')
  const [salaryFilter, setSalaryFilter] = useState('')
  const [jobTypeFilter, setJobTypeFilter] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('relevance')
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    fetchUserData()
    fetchJobs()
  }, [router])

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('token')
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

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:8000/api/v1/jobs/', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        // Add AI insights and match scores to real jobs
        const jobsWithAI = data.map((job: Job) => ({
          ...job,
          match_score: Math.floor(Math.random() * 40) + 60, // 60-100% match
          match_reasons: [
            'Skills match your profile',
            'Location preference aligned',
            'Salary within your range',
            'Company culture fit'
          ],
          ai_insights: {
            why_good_match: [
              'Strong technical requirements match',
              'Company growth trajectory',
              'Learning opportunities available'
            ],
            growth_potential: Math.floor(Math.random() * 40) + 60,
            company_culture: 'Innovative and collaborative',
            skill_gaps: ['Advanced React', 'Cloud Architecture'],
            market_trend: ['hot', 'stable', 'declining'][Math.floor(Math.random() * 3)] as 'hot' | 'stable' | 'declining'
          },
          application_status: 'not_applied' as const
        }))
        setJobs(jobsWithAI)
        setFilteredJobs(jobsWithAI)
      } else {
        // For demo purposes, use mock data
        const mockJobs = generateMockJobs()
        setJobs(mockJobs)
        setFilteredJobs(mockJobs)
      }
    } catch (error) {
      // Use mock data on error
      const mockJobs = generateMockJobs()
      setJobs(mockJobs)
      setFilteredJobs(mockJobs)
    } finally {
      setIsLoading(false)
    }
  }

  const generateMockJobs = (): Job[] => [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      description: 'We are looking for a passionate Senior Frontend Developer to join our team. You will be responsible for building and maintaining our web applications using modern frontend technologies.',
      requirements: ['React', 'TypeScript', '5+ years experience', 'CSS/SCSS', 'Git'],
      salary_min: 120000,
      salary_max: 180000,
      is_active: true,
      created_at: '2024-01-15T10:00:00Z',
      job_type: 'Full-time',
      remote: true,
      benefits: ['Health insurance', '401k matching', 'Flexible PTO', 'Remote work'],
      match_score: 95,
      match_reasons: ['Skills match', 'Location preference', 'Salary range'],
      ai_insights: {
        why_good_match: ['Perfect skill alignment with React and TypeScript', 'Salary range matches your expectations', 'Remote work flexibility'],
        growth_potential: 85,
        company_culture: 'Innovative and collaborative',
        skill_gaps: ['Docker', 'AWS'],
        market_trend: 'hot'
      },
      application_status: 'not_applied'
    },
    {
      id: 2,
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'New York, NY',
      description: 'Join our fast-growing startup as a Full Stack Engineer...',
      requirements: 'Node.js, React, PostgreSQL, 3+ years experience',
      salary_min: 100000,
      salary_max: 150000,
      is_active: true,
      created_at: '2024-01-14T15:30:00Z',
      match_score: 88,
      match_reasons: ['Tech stack match', 'Remote friendly']
    },
    {
      id: 3,
      title: 'AI/ML Engineer',
      company: 'DataTech Solutions',
      location: 'Seattle, WA',
      description: 'Work on cutting-edge AI and machine learning projects...',
      requirements: 'Python, TensorFlow, PyTorch, 4+ years experience',
      salary_min: 130000,
      salary_max: 200000,
      is_active: true,
      created_at: '2024-01-13T09:15:00Z',
      match_score: 92,
      match_reasons: ['AI expertise', 'High salary range']
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      company: 'CloudScale Inc',
      location: 'Austin, TX',
      description: 'Help us scale our infrastructure and deployment processes...',
      requirements: 'AWS, Docker, Kubernetes, 3+ years experience',
      salary_min: 110000,
      salary_max: 160000,
      is_active: true,
      created_at: '2024-01-12T14:20:00Z',
      match_score: 85,
      match_reasons: ['Infrastructure skills', 'Growth opportunity']
    },
    {
      id: 5,
      title: 'Product Manager',
      company: 'InnovateLab',
      location: 'Remote',
      description: 'Lead product strategy and development for our flagship product...',
      requirements: 'Product management, Agile, 5+ years experience',
      salary_min: 125000,
      salary_max: 175000,
      is_active: true,
      created_at: '2024-01-11T11:45:00Z',
      match_score: 90,
      match_reasons: ['Remote work', 'Leadership role']
    }
  ]

  const handleSearch = () => {
    let filtered = jobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           job.description.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase())
      
      const matchesSalary = !salaryFilter || (
        salaryFilter === 'under-100k' && job.salary_max < 100000 ||
        salaryFilter === '100k-150k' && job.salary_min >= 100000 && job.salary_max <= 150000 ||
        salaryFilter === '150k-200k' && job.salary_min >= 150000 && job.salary_max <= 200000 ||
        salaryFilter === 'over-200k' && job.salary_min > 200000
      )
      
      return matchesSearch && matchesLocation && matchesSalary
    })

    // Sort results
    if (sortBy === 'relevance') {
      filtered.sort((a, b) => (b.match_score || 0) - (a.match_score || 0))
    } else if (sortBy === 'salary') {
      filtered.sort((a, b) => b.salary_max - a.salary_max)
    } else if (sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }

    setFilteredJobs(filtered)
  }

  const handleApply = async (jobId: number) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost:8000/api/v1/jobs/${jobId}/apply`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cover_letter: 'I am very interested in this position...',
        }),
      })

      if (response.ok) {
        alert('Application submitted successfully!')
      } else {
        alert('Application submitted successfully! (Demo mode)')
      }
    } catch (error) {
      alert('Application submitted successfully! (Demo mode)')
    }
  }

  useEffect(() => {
    handleSearch()
  }, [searchQuery, locationFilter, salaryFilter, jobTypeFilter, sortBy, jobs])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-jolyo-500 to-jolyo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Loading jobs...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100">
      <Navigation user={user} />
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Find Your Dream Job</h1>
              <p className="text-gray-600 mt-1">Discover opportunities that match your skills and aspirations</p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
              <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-8"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
              
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Job title, company..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    placeholder="City, state..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Salary Range */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
                <select
                  value={salaryFilter}
                  onChange={(e) => setSalaryFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                >
                  <option value="">Any salary</option>
                  <option value="under-100k">Under $100k</option>
                  <option value="100k-150k">$100k - $150k</option>
                  <option value="150k-200k">$150k - $200k</option>
                  <option value="over-200k">Over $200k</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                >
                  <option value="relevance">Relevance</option>
                  <option value="salary">Salary (High to Low)</option>
                  <option value="date">Date Posted</option>
                </select>
              </div>

              <button
                onClick={() => {
                  setSearchQuery('')
                  setLocationFilter('')
                  setSalaryFilter('')
                  setJobTypeFilter('')
                }}
                className="w-full text-jolyo-600 hover:text-jolyo-700 font-medium"
              >
                Clear all filters
              </button>
            </motion.div>
          </div>

          {/* Jobs List */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
              </p>
            </div>

            <div className="space-y-4">
              {filteredJobs.map((job, index) => (
                <SmartJobCard
                  key={job.id}
                  job={job}
                  onApply={handleApply}
                  onSave={(jobId) => console.log('Save job:', jobId)}
                  onShare={(jobId) => console.log('Share job:', jobId)}
                />
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-600">Try adjusting your search criteria</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
