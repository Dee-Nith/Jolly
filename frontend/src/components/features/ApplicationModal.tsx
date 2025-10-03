'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, MapPin, Building, DollarSign, Globe, FileText, Star, Clock, Users, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

interface Application {
  id?: number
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

interface ApplicationModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (application: Application) => void
  application?: Application | null
}

const statusOptions = [
  { id: 'applied', name: 'Applied', icon: Clock, color: 'text-blue-600 bg-blue-100' },
  { id: 'screening', name: 'Screening', icon: Users, color: 'text-yellow-600 bg-yellow-100' },
  { id: 'interview', name: 'Interview', icon: Users, color: 'text-purple-600 bg-purple-100' },
  { id: 'offer', name: 'Offer', icon: CheckCircle, color: 'text-green-600 bg-green-100' },
  { id: 'rejected', name: 'Rejected', icon: XCircle, color: 'text-red-600 bg-red-100' },
  { id: 'withdrawn', name: 'Withdrawn', icon: AlertCircle, color: 'text-gray-600 bg-gray-100' }
]

const priorityOptions = [
  { id: 'low', name: 'Low', color: 'text-green-600 bg-green-100' },
  { id: 'medium', name: 'Medium', color: 'text-yellow-600 bg-yellow-100' },
  { id: 'high', name: 'High', color: 'text-red-600 bg-red-100' }
]

const jobTypeOptions = [
  { id: 'full-time', name: 'Full-time' },
  { id: 'part-time', name: 'Part-time' },
  { id: 'contract', name: 'Contract' },
  { id: 'internship', name: 'Internship' }
]

const sourceOptions = [
  'LinkedIn',
  'Indeed',
  'Glassdoor',
  'Company Website',
  'AngelList',
  'University Career Center',
  'Referral',
  'Other'
]

export default function ApplicationModal({ 
  isOpen, 
  onClose, 
  onSave, 
  application 
}: ApplicationModalProps) {
  const [formData, setFormData] = useState<Application>({
    job_title: application?.job_title || '',
    company: application?.company || '',
    location: application?.location || '',
    status: application?.status || 'applied',
    applied_date: application?.applied_date || new Date().toISOString().split('T')[0],
    salary_min: application?.salary_min || undefined,
    salary_max: application?.salary_max || undefined,
    job_type: application?.job_type || 'full-time',
    remote: application?.remote || false,
    cover_letter: application?.cover_letter || '',
    resume_url: application?.resume_url || '',
    notes: application?.notes || '',
    interview_date: application?.interview_date || '',
    follow_up_date: application?.follow_up_date || '',
    source: application?.source || 'LinkedIn',
    priority: application?.priority || 'medium',
    job_url: application?.job_url || ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    onSave(formData)
    setIsSubmitting(false)
    onClose()
  }

  const getStatusIcon = (statusId: string) => {
    const status = statusOptions.find(s => s.id === statusId)
    const Icon = status?.icon || Clock
    return <Icon className="w-4 h-4" />
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {application ? 'Edit Application' : 'Add New Application'}
              </h2>
              <p className="text-gray-600">Track your job application details</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Job Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    value={formData.job_title}
                    onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                    placeholder="e.g., Senior Frontend Developer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company *
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                    placeholder="e.g., TechCorp Inc."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                    placeholder="e.g., San Francisco, CA"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Type *
                  </label>
                  <select
                    value={formData.job_type}
                    onChange={(e) => setFormData({ ...formData, job_type: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                  >
                    {jobTypeOptions.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Salary Range */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum Salary
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="number"
                      value={formData.salary_min || ''}
                      onChange={(e) => setFormData({ ...formData, salary_min: e.target.value ? parseInt(e.target.value) : undefined })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                      placeholder="80000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Maximum Salary
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="number"
                      value={formData.salary_max || ''}
                      onChange={(e) => setFormData({ ...formData, salary_max: e.target.value ? parseInt(e.target.value) : undefined })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                      placeholder="120000"
                    />
                  </div>
                </div>
              </div>

              {/* Status and Priority */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Application Status *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {statusOptions.map((status) => (
                      <button
                        key={status.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, status: status.id as any })}
                        className={`flex items-center space-x-2 p-3 border rounded-lg transition-colors ${
                          formData.status === status.id
                            ? 'border-jolyo-500 bg-jolyo-50 text-jolyo-700'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {getStatusIcon(status.id)}
                        <span className="text-sm font-medium">{status.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority *
                  </label>
                  <div className="space-y-2">
                    {priorityOptions.map((priority) => (
                      <button
                        key={priority.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, priority: priority.id as any })}
                        className={`w-full flex items-center justify-center p-3 border rounded-lg transition-colors ${
                          formData.priority === priority.id
                            ? 'border-jolyo-500 bg-jolyo-50 text-jolyo-700'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <span className="text-sm font-medium">{priority.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Applied Date *
                  </label>
                  <input
                    type="date"
                    value={formData.applied_date}
                    onChange={(e) => setFormData({ ...formData, applied_date: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Interview Date
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.interview_date || ''}
                    onChange={(e) => setFormData({ ...formData, interview_date: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Follow-up Date
                  </label>
                  <input
                    type="date"
                    value={formData.follow_up_date || ''}
                    onChange={(e) => setFormData({ ...formData, follow_up_date: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Additional Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Source
                  </label>
                  <select
                    value={formData.source}
                    onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                  >
                    {sourceOptions.map((source) => (
                      <option key={source} value={source}>
                        {source}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job URL
                  </label>
                  <input
                    type="url"
                    value={formData.job_url || ''}
                    onChange={(e) => setFormData({ ...formData, job_url: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                    placeholder="https://company.com/jobs/position"
                  />
                </div>
              </div>

              {/* Remote Work */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remote"
                  checked={formData.remote}
                  onChange={(e) => setFormData({ ...formData, remote: e.target.checked })}
                  className="w-4 h-4 text-jolyo-600 border-gray-300 rounded focus:ring-jolyo-500"
                />
                <label htmlFor="remote" className="ml-2 text-sm text-gray-700">
                  Remote position
                </label>
              </div>

              {/* Cover Letter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cover Letter
                </label>
                <textarea
                  value={formData.cover_letter || ''}
                  onChange={(e) => setFormData({ ...formData, cover_letter: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent resize-none"
                  placeholder="Paste your cover letter here..."
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  value={formData.notes || ''}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent resize-none"
                  placeholder="Add any additional notes about this application..."
                />
              </div>
            </form>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
            <button
              onClick={onClose}
              className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
            
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !formData.job_title || !formData.company || !formData.location}
              className="px-6 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 disabled:bg-jolyo-400 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  {application ? 'Update Application' : 'Add Application'}
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
