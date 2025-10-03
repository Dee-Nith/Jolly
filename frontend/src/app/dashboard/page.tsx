'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Navigation from '@/components/layout/Navigation'
import { 
  Search, 
  Briefcase, 
  TrendingUp, 
  Users, 
  Sparkles,
  Target,
  Zap,
  Globe,
  BarChart3,
  ArrowRight,
  Star,
  MapPin,
  DollarSign,
  Building2,
  Calendar
} from 'lucide-react'

export default function DashboardPage() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    // Fetch user data
    fetch('http://localhost:8000/api/v1/users/me', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
      .then(response => {
        if (response.ok) {
          return response.json()
        }
        throw new Error('Failed to fetch user data')
      })
      .then(data => {
        setUser(data)
        setIsLoading(false)
      })
      .catch(() => {
        localStorage.removeItem('token')
        router.push('/login')
      })
  }, [router])

  // Mock job data for dashboard
  const recentJobs = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      salary: '$120k - $180k',
      match_score: 95,
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'New York, NY',
      salary: '$100k - $150k',
      match_score: 88,
      posted: '1 week ago'
    },
    {
      id: 3,
      title: 'AI/ML Engineer',
      company: 'DataTech Solutions',
      location: 'Seattle, WA',
      salary: '$130k - $200k',
      match_score: 92,
      posted: '3 days ago'
    }
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-jolyo-500 to-jolyo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100">
      <Navigation user={user} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.first_name || 'User'}! 👋
          </h1>
          <p className="text-gray-600">
            Ready to find your next opportunity? Let's get started.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              title: 'Applications Sent',
              value: '0',
              icon: <Briefcase className="w-6 h-6" />,
              color: 'from-blue-500 to-blue-600',
              change: '+0%'
            },
            {
              title: 'Interviews Scheduled',
              value: '0',
              icon: <Users className="w-6 h-6" />,
              color: 'from-green-500 to-green-600',
              change: '+0%'
            },
            {
              title: 'Job Matches',
              value: '0',
              icon: <Target className="w-6 h-6" />,
              color: 'from-purple-500 to-purple-600',
              change: '+0%'
            },
            {
              title: 'Profile Views',
              value: '0',
              icon: <TrendingUp className="w-6 h-6" />,
              color: 'from-orange-500 to-orange-600',
              change: '+0%'
            }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-600">{stat.change}</p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center text-white`}>
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Job Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Recommended Jobs</h2>
              <Link 
                href="/jobs"
                className="text-jolyo-600 hover:text-jolyo-700 font-medium flex items-center"
              >
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            
            <div className="space-y-4">
              {recentJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="p-4 border border-gray-200 rounded-lg hover:border-jolyo-300 hover:shadow-sm transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-gray-900 group-hover:text-jolyo-700 transition-colors">
                          {job.title}
                        </h3>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium text-gray-600">{job.match_score}% match</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-gray-600 text-sm mb-2">
                        <div className="flex items-center space-x-1">
                          <Building2 className="w-4 h-4" />
                          <span>{job.company}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-4 h-4" />
                          <span>{job.salary}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-gray-500 text-xs">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>Posted {job.posted}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <button className="p-2 text-gray-400 hover:text-jolyo-600 transition-colors opacity-0 group-hover:opacity-100">
                        <Star className="w-4 h-4" />
                      </button>
                      <button className="bg-jolyo-600 hover:bg-jolyo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors opacity-0 group-hover:opacity-100">
                        Apply
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <Zap className="w-5 h-5 text-jolyo-600 mr-3" />
                  <span className="text-gray-700">AI Job Matching</span>
                </button>
                <button className="w-full flex items-center p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <Globe className="w-5 h-5 text-jolyo-600 mr-3" />
                  <span className="text-gray-700">Global Opportunities</span>
                </button>
                <button className="w-full flex items-center p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <BarChart3 className="w-5 h-5 text-jolyo-600 mr-3" />
                  <span className="text-gray-700">View Analytics</span>
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-r from-jolyo-600 to-jolyo-700 rounded-xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">Complete Your Profile</h3>
              <p className="text-jolyo-100 text-sm mb-4">
                Add your skills, experience, and preferences to get better job matches.
              </p>
              <button className="bg-white text-jolyo-600 px-4 py-2 rounded-lg font-medium hover:bg-jolyo-50 transition-colors">
                Complete Profile
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
