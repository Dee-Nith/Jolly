'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/layout/Navigation'
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Target,
  Clock,
  CheckCircle,
  XCircle,
  Users,
  Calendar,
  MapPin,
  Building,
  DollarSign,
  PieChart,
  Activity,
  Award,
  Star,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'

interface ApplicationStats {
  total: number
  applied: number
  screening: number
  interview: number
  offer: number
  rejected: number
  withdrawn: number
  response_rate: number
  interview_rate: number
  offer_rate: number
  rejection_rate: number
  avg_response_time: number
  avg_interview_time: number
}

interface MonthlyData {
  month: string
  applications: number
  interviews: number
  offers: number
}

interface CompanyData {
  company: string
  applications: number
  interviews: number
  offers: number
  success_rate: number
}

interface LocationData {
  location: string
  applications: number
  avg_salary: number
}

export default function AnalyticsPage() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('6months')
  const [stats, setStats] = useState<ApplicationStats | null>(null)
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([])
  const [companyData, setCompanyData] = useState<CompanyData[]>([])
  const [locationData, setLocationData] = useState<LocationData[]>([])
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    fetchUserData()
    fetchAnalyticsData()
  }, [router, timeRange])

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

  const fetchAnalyticsData = async () => {
    // Mock data for now - in real app, fetch from API
    const mockStats: ApplicationStats = {
      total: 25,
      applied: 8,
      screening: 6,
      interview: 7,
      offer: 3,
      rejected: 1,
      withdrawn: 0,
      response_rate: 68.0,
      interview_rate: 28.0,
      offer_rate: 12.0,
      rejection_rate: 4.0,
      avg_response_time: 3.2,
      avg_interview_time: 7.5
    }

    const mockMonthlyData: MonthlyData[] = [
      { month: 'Jul', applications: 3, interviews: 1, offers: 0 },
      { month: 'Aug', applications: 5, interviews: 2, offers: 1 },
      { month: 'Sep', applications: 7, interviews: 3, offers: 1 },
      { month: 'Oct', applications: 4, interviews: 2, offers: 0 },
      { month: 'Nov', applications: 6, interviews: 4, offers: 1 },
      { month: 'Dec', applications: 8, interviews: 5, offers: 2 }
    ]

    const mockCompanyData: CompanyData[] = [
      { company: 'TechCorp Inc.', applications: 3, interviews: 2, offers: 1, success_rate: 33.3 },
      { company: 'StartupXYZ', applications: 2, interviews: 1, offers: 0, success_rate: 0 },
      { company: 'DesignStudio', applications: 2, interviews: 1, offers: 1, success_rate: 50.0 },
      { company: 'BigTech Corp', applications: 1, interviews: 0, offers: 0, success_rate: 0 },
      { company: 'CloudScale', applications: 1, interviews: 1, offers: 1, success_rate: 100.0 }
    ]

    const mockLocationData: LocationData[] = [
      { location: 'San Francisco, CA', applications: 8, avg_salary: 140000 },
      { location: 'New York, NY', applications: 6, avg_salary: 135000 },
      { location: 'Austin, TX', applications: 4, avg_salary: 95000 },
      { location: 'Seattle, WA', applications: 3, avg_salary: 130000 },
      { location: 'Remote', applications: 4, avg_salary: 120000 }
    ]

    setStats(mockStats)
    setMonthlyData(mockMonthlyData)
    setCompanyData(mockCompanyData)
    setLocationData(mockLocationData)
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

  const getTrendIcon = (value: number, isPositive: boolean = true) => {
    if (isPositive) {
      return value > 0 ? <ArrowUpRight className="w-4 h-4 text-green-600" /> : <ArrowDownRight className="w-4 h-4 text-red-600" />
    } else {
      return value > 0 ? <ArrowDownRight className="w-4 h-4 text-red-600" /> : <ArrowUpRight className="w-4 h-4 text-green-600" />
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-jolyo-500 to-jolyo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    )
  }

  if (!stats) return null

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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
              <p className="text-gray-600">
                Track your job search performance and insights
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
              >
                <option value="3months">Last 3 months</option>
                <option value="6months">Last 6 months</option>
                <option value="1year">Last year</option>
                <option value="all">All time</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Key Metrics */}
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
                <div className="flex items-center mt-1">
                  {getTrendIcon(12)}
                  <span className="text-sm text-green-600 ml-1">+12% from last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-jolyo-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-jolyo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Response Rate</p>
                <p className="text-2xl font-bold text-gray-900">{stats.response_rate}%</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(5)}
                  <span className="text-sm text-green-600 ml-1">+5% from last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Interview Rate</p>
                <p className="text-2xl font-bold text-gray-900">{stats.interview_rate}%</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(8)}
                  <span className="text-sm text-green-600 ml-1">+8% from last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Offer Rate</p>
                <p className="text-2xl font-bold text-gray-900">{stats.offer_rate}%</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(3)}
                  <span className="text-sm text-green-600 ml-1">+3% from last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Application Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Timeline</h3>
            <div className="space-y-4">
              {monthlyData.map((month, index) => (
                <div key={month.month} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-jolyo-100 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-medium text-jolyo-700">{month.month}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{month.applications} applications</span>
                        <span>{month.interviews} interviews</span>
                        <span>{month.offers} offers</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-gradient-to-r from-jolyo-500 to-jolyo-600 h-2 rounded-full"
                          style={{ width: `${(month.applications / 8) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Application Status Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Distribution</h3>
            <div className="space-y-4">
              {[
                { status: 'Applied', count: stats.applied, color: 'bg-blue-500' },
                { status: 'Screening', count: stats.screening, color: 'bg-yellow-500' },
                { status: 'Interview', count: stats.interview, color: 'bg-purple-500' },
                { status: 'Offer', count: stats.offer, color: 'bg-green-500' },
                { status: 'Rejected', count: stats.rejected, color: 'bg-red-500' }
              ].map((item) => (
                <div key={item.status} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <span className="text-sm font-medium text-gray-700">{item.status}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">{item.count}</span>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`${item.color} h-2 rounded-full`}
                        style={{ width: `${(item.count / stats.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Company Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Company Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Company</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Applications</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Interviews</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Offers</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Success Rate</th>
                </tr>
              </thead>
              <tbody>
                {companyData.map((company, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span className="font-medium text-gray-900">{company.company}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{company.applications}</td>
                    <td className="py-3 px-4 text-gray-600">{company.interviews}</td>
                    <td className="py-3 px-4 text-gray-600">{company.offers}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        company.success_rate >= 50 ? 'bg-green-100 text-green-700' :
                        company.success_rate >= 25 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {company.success_rate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Location Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Location Insights</h3>
            <div className="space-y-4">
              {locationData.map((location, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-700">{location.location}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">{location.applications} applications</div>
                    <div className="text-sm text-gray-500">Avg: ${location.avg_salary.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Strong Performance</p>
                  <p className="text-sm text-gray-600">Your response rate is 15% above average</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Focus Areas</p>
                  <p className="text-sm text-gray-600">Consider applying to more remote positions</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Success Tips</p>
                  <p className="text-sm text-gray-600">Your interview rate is excellent, keep it up!</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
