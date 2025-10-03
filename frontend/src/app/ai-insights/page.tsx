'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/layout/Navigation'
import { 
  Sparkles, 
  Brain, 
  Target, 
  TrendingUp, 
  Lightbulb, 
  CheckCircle, 
  AlertCircle,
  Star,
  Zap,
  BarChart3,
  FileText,
  Users,
  MapPin,
  Clock,
  Award,
  ArrowRight,
  RefreshCw,
  Download,
  Share2,
  BookOpen,
  MessageSquare,
  Settings
} from 'lucide-react'

interface AIInsight {
  id: string
  type: 'match' | 'optimization' | 'recommendation' | 'trend'
  title: string
  description: string
  confidence: number
  impact: 'high' | 'medium' | 'low'
  category: string
  action?: string
  data?: any
}

interface JobMatch {
  id: number
  title: string
  company: string
  location: string
  match_score: number
  reasons: string[]
  salary_range: string
  job_type: string
  remote: boolean
  posted_date: string
  skills_match: string[]
  missing_skills: string[]
}

interface ResumeAnalysis {
  overall_score: number
  strengths: string[]
  improvements: string[]
  keyword_density: { [key: string]: number }
  ats_score: number
  suggestions: string[]
}

export default function AIInsightsPage() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('insights')
  const [insights, setInsights] = useState<AIInsight[]>([])
  const [jobMatches, setJobMatches] = useState<JobMatch[]>([])
  const [resumeAnalysis, setResumeAnalysis] = useState<ResumeAnalysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    fetchUserData()
    fetchAIInsights()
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

  const fetchAIInsights = async () => {
    // Mock data for now - in real app, fetch from AI API
    const mockInsights: AIInsight[] = [
      {
        id: '1',
        type: 'match',
        title: 'Perfect Match Found!',
        description: 'We found 3 jobs that match 95%+ of your skills and preferences. These positions align perfectly with your career goals.',
        confidence: 95,
        impact: 'high',
        category: 'Job Matching',
        action: 'View Matches',
        data: { match_count: 3, avg_score: 96 }
      },
      {
        id: '2',
        type: 'optimization',
        title: 'Resume Optimization Opportunity',
        description: 'Your resume could be 23% more effective with these keyword optimizations. Add these industry-specific terms to improve ATS compatibility.',
        confidence: 87,
        impact: 'high',
        category: 'Resume',
        action: 'Optimize Resume',
        data: { improvement_potential: 23, keywords: ['React', 'TypeScript', 'AWS'] }
      },
      {
        id: '3',
        type: 'recommendation',
        title: 'Skill Development Suggestion',
        description: 'Learning Docker and Kubernetes could increase your job match rate by 40%. These are highly demanded skills in your target roles.',
        confidence: 82,
        impact: 'medium',
        category: 'Skills',
        action: 'View Learning Path',
        data: { skill_demand: 85, learning_time: '2-3 weeks' }
      },
      {
        id: '4',
        type: 'trend',
        title: 'Market Trend Alert',
        description: 'Remote work opportunities in your field have increased 35% this month. Consider updating your location preferences.',
        confidence: 91,
        impact: 'medium',
        category: 'Market',
        action: 'Update Preferences',
        data: { trend_direction: 'up', percentage: 35 }
      },
      {
        id: '5',
        type: 'optimization',
        title: 'Application Timing Optimization',
        description: 'Apply to jobs within 24 hours of posting for 60% better response rates. You have 5 new matches posted today.',
        confidence: 78,
        impact: 'high',
        category: 'Strategy',
        action: 'Apply Now',
        data: { new_jobs: 5, optimal_window: '24 hours' }
      }
    ]

    const mockJobMatches: JobMatch[] = [
      {
        id: 1,
        title: 'Senior Full Stack Developer',
        company: 'TechCorp Inc.',
        location: 'San Francisco, CA',
        match_score: 98,
        reasons: ['Perfect skill match', 'Salary within range', 'Remote friendly'],
        salary_range: '$120k - $160k',
        job_type: 'Full-time',
        remote: true,
        posted_date: '2024-01-15T10:00:00Z',
        skills_match: ['React', 'Node.js', 'TypeScript', 'AWS', 'PostgreSQL'],
        missing_skills: ['Docker']
      },
      {
        id: 2,
        title: 'Frontend Engineer',
        company: 'StartupXYZ',
        location: 'New York, NY',
        match_score: 94,
        reasons: ['Strong frontend focus', 'Growth opportunity', 'Great culture'],
        salary_range: '$100k - $140k',
        job_type: 'Full-time',
        remote: false,
        posted_date: '2024-01-14T14:30:00Z',
        skills_match: ['React', 'TypeScript', 'Next.js', 'Tailwind'],
        missing_skills: ['GraphQL', 'Testing']
      },
      {
        id: 3,
        title: 'Software Engineer',
        company: 'DesignStudio',
        location: 'Austin, TX',
        match_score: 91,
        reasons: ['Creative environment', 'Modern tech stack', 'Work-life balance'],
        salary_range: '$90k - $120k',
        job_type: 'Full-time',
        remote: true,
        posted_date: '2024-01-13T09:15:00Z',
        skills_match: ['React', 'JavaScript', 'CSS', 'Git'],
        missing_skills: ['TypeScript', 'Testing', 'CI/CD']
      }
    ]

    const mockResumeAnalysis: ResumeAnalysis = {
      overall_score: 78,
      strengths: [
        'Strong technical skills section',
        'Quantified achievements present',
        'Clean, professional format',
        'Relevant keywords included'
      ],
      improvements: [
        'Add more action verbs',
        'Include specific technologies',
        'Expand on project impact',
        'Add certifications section'
      ],
      keyword_density: {
        'React': 8,
        'JavaScript': 12,
        'Node.js': 5,
        'TypeScript': 3,
        'AWS': 2
      },
      ats_score: 85,
      suggestions: [
        'Add "Agile" and "Scrum" keywords',
        'Include "Docker" and "Kubernetes"',
        'Mention "CI/CD" experience',
        'Add "REST API" and "GraphQL"'
      ]
    }

    setInsights(mockInsights)
    setJobMatches(mockJobMatches)
    setResumeAnalysis(mockResumeAnalysis)
    setIsLoading(false)
  }

  const handleAnalyzeResume = async () => {
    setIsAnalyzing(true)
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000))
    setIsAnalyzing(false)
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'match': return <Target className="w-5 h-5" />
      case 'optimization': return <Zap className="w-5 h-5" />
      case 'recommendation': return <Lightbulb className="w-5 h-5" />
      case 'trend': return <TrendingUp className="w-5 h-5" />
      default: return <Brain className="w-5 h-5" />
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'match': return 'text-green-600 bg-green-100'
      case 'optimization': return 'text-blue-600 bg-blue-100'
      case 'recommendation': return 'text-yellow-600 bg-yellow-100'
      case 'trend': return 'text-purple-600 bg-purple-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-jolyo-500 to-jolyo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Loading AI insights...</p>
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Insights</h1>
              <p className="text-gray-600">
                Intelligent recommendations powered by AI to boost your job search
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Settings className="w-4 h-4 mr-2 inline" />
                Settings
              </button>
              <button className="px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors">
                <RefreshCw className="w-4 h-4 mr-2 inline" />
                Refresh
              </button>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'insights', name: 'AI Insights', count: insights.length },
                { id: 'matches', name: 'Job Matches', count: jobMatches.length },
                { id: 'resume', name: 'Resume Analysis', count: resumeAnalysis ? 1 : 0 },
                { id: 'recommendations', name: 'Recommendations', count: 0 }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-jolyo-500 text-jolyo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                  <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'insights' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {insights.map((insight, index) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${getInsightColor(insight.type)}`}>
                        {getInsightIcon(insight.type)}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{insight.title}</h3>
                        <p className="text-sm text-gray-500">{insight.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${getImpactColor(insight.impact)}`}>
                        {insight.impact} impact
                      </span>
                      <span className="text-sm font-medium text-gray-600">
                        {insight.confidence}%
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{insight.description}</p>

                  {insight.action && (
                    <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors">
                      <span>{insight.action}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'matches' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">AI-Powered Job Matches</h2>
              <div className="text-sm text-gray-600">
                Sorted by match score
              </div>
            </div>

            <div className="space-y-4">
              {jobMatches.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm font-medium text-gray-600">{job.match_score}% match</span>
                          </div>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            job.match_score >= 95 ? 'bg-green-100 text-green-700' :
                            job.match_score >= 85 ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {job.match_score >= 95 ? 'Excellent' : job.match_score >= 85 ? 'Good' : 'Fair'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{job.company}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{new Date(job.posted_date).toLocaleDateString()}</span>
                        </div>
                        {job.remote && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                            Remote
                          </span>
                        )}
                      </div>

                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-2">
                          <strong>Why this is a great match:</strong>
                        </p>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {job.reasons.map((reason, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <CheckCircle className="w-3 h-3 text-green-500" />
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">Skills Match</p>
                          <div className="flex flex-wrap gap-1">
                            {job.skills_match.map((skill, idx) => (
                              <span key={idx} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">Missing Skills</p>
                          <div className="flex flex-wrap gap-1">
                            {job.missing_skills.map((skill, idx) => (
                              <span key={idx} className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">{job.salary_range}</span> • {job.job_type}
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                            View Details
                          </button>
                          <button className="px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors">
                            Apply Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'resume' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">Resume Analysis</h2>
              <button
                onClick={handleAnalyzeResume}
                disabled={isAnalyzing}
                className="px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 disabled:bg-jolyo-400 disabled:cursor-not-allowed transition-colors flex items-center"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4 mr-2" />
                    Analyze Resume
                  </>
                )}
              </button>
            </div>

            {resumeAnalysis && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Overall Score */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Score</h3>
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-r from-jolyo-500 to-jolyo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-white">{resumeAnalysis.overall_score}</span>
                    </div>
                    <p className="text-sm text-gray-600">Out of 100</p>
                    <div className="mt-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-jolyo-500 to-jolyo-600 h-2 rounded-full"
                          style={{ width: `${resumeAnalysis.overall_score}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* ATS Score */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">ATS Compatibility</h3>
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-white">{resumeAnalysis.ats_score}</span>
                    </div>
                    <p className="text-sm text-gray-600">ATS Score</p>
                    <div className="mt-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full"
                          style={{ width: `${resumeAnalysis.ats_score}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Strengths */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Strengths</h3>
                  <div className="space-y-3">
                    {resumeAnalysis.strengths.map((strength, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-gray-700">{strength}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Improvements */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Areas for Improvement</h3>
                  <div className="space-y-3">
                    {resumeAnalysis.improvements.map((improvement, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-gray-700">{improvement}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Keyword Density */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:col-span-2">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Keyword Density</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {Object.entries(resumeAnalysis.keyword_density).map(([keyword, count]) => (
                      <div key={keyword} className="text-center">
                        <div className="text-2xl font-bold text-jolyo-600">{count}</div>
                        <div className="text-sm text-gray-600">{keyword}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suggestions */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:col-span-2">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Suggestions</h3>
                  <div className="space-y-3">
                    {resumeAnalysis.suggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5" />
                        <span className="text-sm text-gray-700">{suggestion}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'recommendations' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Recommendations coming soon</h3>
            <p className="text-gray-600">AI-powered career recommendations and learning paths will be available here.</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
