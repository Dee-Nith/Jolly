'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/layout/Navigation'
import ApplicationModal from '@/components/features/ApplicationModal'
import { 
  Plus, 
  Search, 
  Filter, 
  Calendar,
  MapPin,
  Building,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  BarChart3,
  FileText,
  Mail,
  Phone,
  ExternalLink,
  Star,
  Users,
  Target
} from 'lucide-react'

interface Application {
  id: number
  job_title: string
  company: string
  location: string
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected' | 'withdrawn'
  applied_date: string
  salary_min?: number
  salary_max?: number
  job_type: 'full-time' | 'part-time' | 'contract' | 'internship'
  remote: boolean
  cover_letter?: string
  resume_url?: string
  notes?: string
  interview_date?: string
  follow_up_date?: string
  source: string
  priority: 'low' | 'medium' | 'high'
  job_url?: string
}

interface ApplicationStats {
  total: number
  applied: number
  screening: number
  interview: number
  offer: number
  rejected: number
  response_rate: number
  interview_rate: number
  offer_rate: number
}

export default function ApplicationsPage() {
  const [user, setUser] = useState(null)
  const [applications, setApplications] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showAddApplication, setShowAddApplication] = useState(false)
  const [editingApplication, setEditingApplication] = useState<Application | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [sortBy, setSortBy] = useState('applied_date')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    fetchUserData()
    fetchApplications()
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

  const fetchApplications = async () => {
    // Mock data for now - in real app, fetch from API
    const mockApplications: Application[] = [
      {
        id: 1,
        job_title: 'Senior Frontend Developer',
        company: 'TechCorp Inc.',
        location: 'San Francisco, CA',
        status: 'interview',
        applied_date: '2024-01-15T10:00:00Z',
        salary_min: 120000,
        salary_max: 160000,
        job_type: 'full-time',
        remote: true,
        cover_letter: 'I am excited to apply for this position...',
        notes: 'Great company culture, remote-first approach',
        interview_date: '2024-01-25T14:00:00Z',
        follow_up_date: '2024-01-30T10:00:00Z',
        source: 'LinkedIn',
        priority: 'high',
        job_url: 'https://techcorp.com/jobs/senior-frontend-dev'
      },
      {
        id: 2,
        job_title: 'Full Stack Engineer',
        company: 'StartupXYZ',
        location: 'New York, NY',
        status: 'screening',
        applied_date: '2024-01-12T09:30:00Z',
        salary_min: 100000,
        salary_max: 140000,
        job_type: 'full-time',
        remote: false,
        cover_letter: 'I am passionate about full-stack development...',
        notes: 'Fast-growing startup, equity options available',
        follow_up_date: '2024-01-20T10:00:00Z',
        source: 'Company Website',
        priority: 'medium',
        job_url: 'https://startupxyz.com/careers'
      },
      {
        id: 3,
        job_title: 'React Developer',
        company: 'DesignStudio',
        location: 'Austin, TX',
        status: 'applied',
        applied_date: '2024-01-10T16:45:00Z',
        salary_min: 80000,
        salary_max: 110000,
        job_type: 'full-time',
        remote: true,
        cover_letter: 'I have extensive experience with React...',
        notes: 'Creative agency, great work-life balance',
        follow_up_date: '2024-01-18T10:00:00Z',
        source: 'Indeed',
        priority: 'medium',
        job_url: 'https://designstudio.com/jobs'
      },
      {
        id: 4,
        job_title: 'Software Engineer Intern',
        company: 'BigTech Corp',
        location: 'Seattle, WA',
        status: 'rejected',
        applied_date: '2024-01-05T11:20:00Z',
        salary_min: 6000,
        salary_max: 8000,
        job_type: 'internship',
        remote: false,
        cover_letter: 'I am eager to learn and contribute...',
        notes: 'Competitive program, good learning opportunity',
        source: 'University Career Center',
        priority: 'low',
        job_url: 'https://bigtech.com/internships'
      },
      {
        id: 5,
        job_title: 'DevOps Engineer',
        company: 'CloudScale',
        location: 'Remote',
        status: 'offer',
        applied_date: '2024-01-08T14:15:00Z',
        salary_min: 130000,
        salary_max: 170000,
        job_type: 'full-time',
        remote: true,
        cover_letter: 'I am excited about cloud infrastructure...',
        notes: 'Great team, cutting-edge technology',
        interview_date: '2024-01-20T10:00:00Z',
        source: 'AngelList',
        priority: 'high',
        job_url: 'https://cloudscale.com/careers'
      }
    ]

    setApplications(mockApplications)
    setIsLoading(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied': return 'text-blue-600 bg-blue-100'
      case 'screening': return 'text-yellow-600 bg-yellow-100'
      case 'interview': return 'text-purple-600 bg-purple-100'
      case 'offer': return 'text-green-600 bg-green-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      case 'withdrawn': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'applied': return <Clock className="w-4 h-4" />
      case 'screening': return <Eye className="w-4 h-4" />
      case 'interview': return <Users className="w-4 h-4" />
      case 'offer': return <CheckCircle className="w-4 h-4" />
      case 'rejected': return <XCircle className="w-4 h-4" />
      case 'withdrawn': return <AlertCircle className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const calculateStats = (): ApplicationStats => {
    const total = applications.length
    const applied = applications.filter(app => app.status === 'applied').length
    const screening = applications.filter(app => app.status === 'screening').length
    const interview = applications.filter(app => app.status === 'interview').length
    const offer = applications.filter(app => app.status === 'offer').length
    const rejected = applications.filter(app => app.status === 'rejected').length
    
    const response_rate = total > 0 ? ((total - applied) / total) * 100 : 0
    const interview_rate = total > 0 ? (interview / total) * 100 : 0
    const offer_rate = total > 0 ? (offer / total) * 100 : 0

    return {
      total,
      applied,
      screening,
      interview,
      offer,
      rejected,
      response_rate,
      interview_rate,
      offer_rate
    }
  }

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.job_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter
    const matchesPriority = priorityFilter === 'all' || app.priority === priorityFilter
    
    return matchesSearch && matchesStatus && matchesPriority
  }).sort((a, b) => {
    const aValue = a[sortBy as keyof Application]
    const bValue = b[sortBy as keyof Application]
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })

  const handleSaveApplication = (application: Application) => {
    if (editingApplication) {
      setApplications(applications.map(app => 
        app.id === editingApplication.id ? { ...application, id: editingApplication.id } : app
      ))
    } else {
      setApplications([...applications, { ...application, id: Date.now() }])
    }
    setEditingApplication(null)
  }

  const handleEditApplication = (application: Application) => {
    setEditingApplication(application)
    setShowAddApplication(true)
  }

  const handleDeleteApplication = (id: number) => {
    setApplications(applications.filter(app => app.id !== id))
  }

  const stats = calculateStats()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-jolyo-500 to-jolyo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Loading your applications...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100">
      <Navigation user={user} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Applications</h1>
              <p className="text-gray-600">
                Track and manage your job applications
              </p>
            </div>
            <button
              onClick={() => setShowAddApplication(true)}
              className="flex items-center px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Application
            </button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-jolyo-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-jolyo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Response Rate</p>
                <p className="text-2xl font-bold text-gray-900">{stats.response_rate.toFixed(1)}%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Interviews</p>
                <p className="text-2xl font-bold text-gray-900">{stats.interview}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Offers</p>
                <p className="text-2xl font-bold text-gray-900">{stats.offer}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search applications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
            >
              <option value="all">All Statuses</option>
              <option value="applied">Applied</option>
              <option value="screening">Screening</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
              <option value="withdrawn">Withdrawn</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>

            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-')
                setSortBy(field)
                setSortOrder(order as 'asc' | 'desc')
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
            >
              <option value="applied_date-desc">Newest First</option>
              <option value="applied_date-asc">Oldest First</option>
              <option value="company-asc">Company A-Z</option>
              <option value="company-desc">Company Z-A</option>
              <option value="job_title-asc">Job Title A-Z</option>
              <option value="job_title-desc">Job Title Z-A</option>
            </select>
          </div>
        </motion.div>

        {/* Applications List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-4"
        >
          {filteredApplications.map((application, index) => (
            <motion.div
              key={application.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {application.job_title}
                    </h3>
                    <span className={`px-2 py-1 text-xs rounded-full flex items-center space-x-1 ${getStatusColor(application.status)}`}>
                      {getStatusIcon(application.status)}
                      <span className="capitalize">{application.status}</span>
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(application.priority)}`}>
                      {application.priority} priority
                    </span>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <Building className="w-4 h-4" />
                      <span>{application.company}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{application.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Applied {new Date(application.applied_date).toLocaleDateString()}</span>
                    </div>
                    {application.remote && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                        Remote
                      </span>
                    )}
                  </div>

                  {application.salary_min && application.salary_max && (
                    <p className="text-sm text-gray-600 mb-3">
                      ${application.salary_min.toLocaleString()} - ${application.salary_max.toLocaleString()}
                    </p>
                  )}

                  {application.notes && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {application.notes}
                    </p>
                  )}

                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>Source: {application.source}</span>
                    {application.interview_date && (
                      <span>Interview: {new Date(application.interview_date).toLocaleDateString()}</span>
                    )}
                    {application.follow_up_date && (
                      <span>Follow-up: {new Date(application.follow_up_date).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  {application.job_url && (
                    <a
                      href={application.job_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-400 hover:text-jolyo-600 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    onClick={() => handleEditApplication(application)}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteApplication(application.id)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {filteredApplications.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all'
                  ? 'Try adjusting your filters to see more results.'
                  : 'Start tracking your job applications by adding your first one.'}
              </p>
              <button
                onClick={() => setShowAddApplication(true)}
                className="px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2 inline" />
                Add Application
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Application Modal */}
      <ApplicationModal
        isOpen={showAddApplication}
        onClose={() => {
          setShowAddApplication(false)
          setEditingApplication(null)
        }}
        onSave={handleSaveApplication}
        application={editingApplication}
      />
    </div>
  )
}
