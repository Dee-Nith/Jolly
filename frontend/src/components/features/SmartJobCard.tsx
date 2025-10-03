'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { 
  Star, 
  MapPin, 
  Building, 
  Clock, 
  DollarSign, 
  ExternalLink, 
  Heart, 
  Share2,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Users,
  Zap,
  Target
} from 'lucide-react'

interface SmartJobCardProps {
  job: {
    id: number
    title: string
    company: string
    location: string
    salary_min?: number
    salary_max?: number
    job_type: string
    remote: boolean
    posted_date: string
    description: string
    requirements: string[]
    benefits: string[]
    match_score: number
    ai_insights: {
      why_good_match: string[]
      growth_potential: number
      company_culture: string
      skill_gaps: string[]
      market_trend: 'hot' | 'stable' | 'declining'
    }
    application_status?: 'not_applied' | 'applied' | 'screening' | 'interview' | 'offer' | 'rejected'
  }
  onApply: (jobId: number) => void
  onSave: (jobId: number) => void
  onShare: (jobId: number) => void
}

export default function SmartJobCard({ job, onApply, onSave, onShare }: SmartJobCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  const getMatchColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 75) return 'text-blue-600 bg-blue-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getMatchLabel = (score: number) => {
    if (score >= 90) return 'Perfect Match'
    if (score >= 75) return 'Great Match'
    if (score >= 60) return 'Good Match'
    return 'Fair Match'
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'hot': return <TrendingUp className="w-4 h-4 text-red-500" />
      case 'stable': return <Target className="w-4 h-4 text-green-500" />
      case 'declining': return <AlertCircle className="w-4 h-4 text-yellow-500" />
      default: return <Target className="w-4 h-4 text-gray-500" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'hot': return 'text-red-600 bg-red-100'
      case 'stable': return 'text-green-600 bg-green-100'
      case 'declining': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied': return 'text-blue-600 bg-blue-100'
      case 'screening': return 'text-yellow-600 bg-yellow-100'
      case 'interview': return 'text-purple-600 bg-purple-100'
      case 'offer': return 'text-green-600 bg-green-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
    onSave(job.id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
    >
      {/* Header */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs rounded-full flex items-center space-x-1 ${getMatchColor(job.match_score)}`}>
                  <Star className="w-3 h-3" />
                  <span>{job.match_score}%</span>
                </span>
                <span className="text-xs text-gray-500">{getMatchLabel(job.match_score)}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center space-x-1">
                <Building className="w-4 h-4" />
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

            {job.salary_min && job.salary_max && (
              <div className="flex items-center space-x-1 text-sm text-gray-600 mb-3">
                <DollarSign className="w-4 h-4" />
                <span>${job.salary_min.toLocaleString()} - ${job.salary_max.toLocaleString()}</span>
                <span className="text-gray-400">•</span>
                <span>{job.job_type}</span>
              </div>
            )}

            {/* AI Insights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center space-x-2">
                {getTrendIcon(job.ai_insights.market_trend)}
                <div>
                  <p className="text-xs text-gray-500">Market Trend</p>
                  <p className={`text-xs font-medium ${getTrendColor(job.ai_insights.market_trend)}`}>
                    {job.ai_insights.market_trend.charAt(0).toUpperCase() + job.ai_insights.market_trend.slice(1)}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-500">Growth Potential</p>
                  <p className="text-xs font-medium text-blue-600">{job.ai_insights.growth_potential}%</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-purple-500" />
                <div>
                  <p className="text-xs text-gray-500">Culture</p>
                  <p className="text-xs font-medium text-purple-600">{job.ai_insights.company_culture}</p>
                </div>
              </div>
            </div>

            {/* Why Good Match */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Why this is a great match:</p>
              <div className="space-y-1">
                {job.ai_insights.why_good_match.slice(0, 2).map((reason, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    <span className="text-sm text-gray-600">{reason}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Status */}
            {job.application_status && job.application_status !== 'not_applied' && (
              <div className="mb-4">
                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(job.application_status)}`}>
                  {job.application_status.charAt(0).toUpperCase() + job.application_status.slice(1)}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2 ml-4">
            <button
              onClick={handleSave}
              className={`p-2 rounded-lg transition-colors ${
                isSaved ? 'text-red-500 bg-red-100' : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => onShare(job.id)}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm text-jolyo-600 hover:text-jolyo-700 transition-colors"
          >
            {isExpanded ? 'Show Less' : 'Show More Details'}
          </button>
          <div className="flex items-center space-x-3">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              View Details
            </button>
            <button
              onClick={() => onApply(job.id)}
              className="px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors flex items-center space-x-2"
            >
              <Zap className="w-4 h-4" />
              <span>Apply Now</span>
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-gray-200 p-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Job Description */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Job Description</h4>
              <p className="text-sm text-gray-600 line-clamp-4">{job.description}</p>
            </div>

            {/* Requirements */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Key Requirements</h4>
              <div className="space-y-1">
                {job.requirements.slice(0, 5).map((req, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-1 h-1 bg-gray-400 rounded-full" />
                    <span className="text-sm text-gray-600">{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Benefits & Perks</h4>
              <div className="space-y-1">
                {job.benefits.slice(0, 5).map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    <span className="text-sm text-gray-600">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill Gaps */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Skill Gaps to Address</h4>
              <div className="space-y-1">
                {job.ai_insights.skill_gaps.map((skill, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <AlertCircle className="w-3 h-3 text-yellow-500" />
                    <span className="text-sm text-gray-600">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
