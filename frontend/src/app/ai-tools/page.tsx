'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/layout/Navigation'
import { 
  Sparkles, 
  FileText, 
  Brain, 
  Wand2, 
  Copy, 
  Download, 
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Target,
  Users,
  Briefcase,
  MapPin,
  Calendar,
  Star,
  ArrowRight,
  Settings,
  BookOpen,
  MessageSquare,
  Zap
} from 'lucide-react'

interface CoverLetterData {
  job_title: string
  company: string
  location: string
  job_description: string
  your_experience: string
  key_skills: string[]
  tone: 'professional' | 'friendly' | 'enthusiastic' | 'formal'
  length: 'short' | 'medium' | 'long'
}

interface GeneratedContent {
  cover_letter: string
  confidence: number
  suggestions: string[]
  keywords_used: string[]
  word_count: number
}

export default function AIToolsPage() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTool, setActiveTool] = useState('cover-letter')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null)
  const [coverLetterData, setCoverLetterData] = useState<CoverLetterData>({
    job_title: '',
    company: '',
    location: '',
    job_description: '',
    your_experience: '',
    key_skills: [],
    tone: 'professional',
    length: 'medium'
  })
  const [newSkill, setNewSkill] = useState('')
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    fetchUserData()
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
    setIsLoading(false)
  }

  const handleGenerateCoverLetter = async () => {
    if (!coverLetterData.job_title || !coverLetterData.company || !coverLetterData.job_description) {
      return
    }

    setIsGenerating(true)
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const mockGeneratedContent: GeneratedContent = {
      cover_letter: `Dear Hiring Manager,

I am writing to express my strong interest in the ${coverLetterData.job_title} position at ${coverLetterData.company}. With my extensive experience in ${coverLetterData.your_experience} and proven track record of delivering high-quality solutions, I am confident that I would be a valuable addition to your team.

In my previous roles, I have successfully ${coverLetterData.key_skills.length > 0 ? `utilized ${coverLetterData.key_skills.join(', ')}` : 'leveraged my technical skills'} to drive innovation and improve efficiency. My experience aligns perfectly with the requirements outlined in your job posting, particularly in ${coverLetterData.job_description.split(' ').slice(0, 10).join(' ')}.

What excites me most about this opportunity at ${coverLetterData.company} is the chance to contribute to ${coverLetterData.location ? `your team in ${coverLetterData.location}` : 'your innovative projects'}. I am particularly drawn to your company's commitment to excellence and innovation, which resonates with my own professional values.

I am eager to discuss how my skills and experience can contribute to ${coverLetterData.company}'s continued success. Thank you for considering my application, and I look forward to hearing from you soon.

Best regards,
${user?.first_name || 'Your Name'}`,
      confidence: 92,
      suggestions: [
        'Add specific metrics or achievements',
        'Mention a recent company accomplishment',
        'Include a call-to-action for next steps'
      ],
      keywords_used: coverLetterData.key_skills.slice(0, 5),
      word_count: 180
    }
    
    setGeneratedContent(mockGeneratedContent)
    setIsGenerating(false)
  }

  const addSkill = () => {
    if (newSkill.trim() && !coverLetterData.key_skills.includes(newSkill.trim())) {
      setCoverLetterData({
        ...coverLetterData,
        key_skills: [...coverLetterData.key_skills, newSkill.trim()]
      })
      setNewSkill('')
    }
  }

  const removeSkill = (skill: string) => {
    setCoverLetterData({
      ...coverLetterData,
      key_skills: coverLetterData.key_skills.filter(s => s !== skill)
    })
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const downloadContent = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-jolyo-500 to-jolyo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Loading AI tools...</p>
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Tools</h1>
              <p className="text-gray-600">
                Powerful AI-powered tools to enhance your job search
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Settings className="w-4 h-4 mr-2 inline" />
                Settings
              </button>
            </div>
          </div>
        </motion.div>

        {/* Tool Selection */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { id: 'cover-letter', name: 'Cover Letter Generator', icon: FileText, description: 'Generate personalized cover letters' },
              { id: 'resume-optimizer', name: 'Resume Optimizer', icon: Wand2, description: 'Optimize your resume for ATS' },
              { id: 'interview-prep', name: 'Interview Prep', icon: MessageSquare, description: 'Practice interview questions' }
            ].map((tool) => (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`p-6 rounded-xl border-2 transition-colors text-left ${
                  activeTool === tool.id
                    ? 'border-jolyo-500 bg-jolyo-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <tool.icon className={`w-6 h-6 ${activeTool === tool.id ? 'text-jolyo-600' : 'text-gray-600'}`} />
                  <h3 className={`font-semibold ${activeTool === tool.id ? 'text-jolyo-700' : 'text-gray-900'}`}>
                    {tool.name}
                  </h3>
                </div>
                <p className="text-sm text-gray-600">{tool.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Cover Letter Generator */}
        {activeTool === 'cover-letter' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Input Form */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Cover Letter Generator</h2>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      value={coverLetterData.job_title}
                      onChange={(e) => setCoverLetterData({ ...coverLetterData, job_title: e.target.value })}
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
                      value={coverLetterData.company}
                      onChange={(e) => setCoverLetterData({ ...coverLetterData, company: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                      placeholder="e.g., TechCorp Inc."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={coverLetterData.location}
                    onChange={(e) => setCoverLetterData({ ...coverLetterData, location: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                    placeholder="e.g., San Francisco, CA"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Description *
                  </label>
                  <textarea
                    value={coverLetterData.job_description}
                    onChange={(e) => setCoverLetterData({ ...coverLetterData, job_description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent resize-none"
                    placeholder="Paste the job description here..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Experience
                  </label>
                  <textarea
                    value={coverLetterData.your_experience}
                    onChange={(e) => setCoverLetterData({ ...coverLetterData, your_experience: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent resize-none"
                    placeholder="Briefly describe your relevant experience..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Key Skills
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {coverLetterData.key_skills.map((skill, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 bg-jolyo-100 text-jolyo-700 text-sm rounded-full"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="ml-2 text-jolyo-500 hover:text-jolyo-700"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                      placeholder="Add a skill (e.g., React, Python, AWS)"
                    />
                    <button
                      type="button"
                      onClick={addSkill}
                      className="px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tone
                    </label>
                    <select
                      value={coverLetterData.tone}
                      onChange={(e) => setCoverLetterData({ ...coverLetterData, tone: e.target.value as any })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                    >
                      <option value="professional">Professional</option>
                      <option value="friendly">Friendly</option>
                      <option value="enthusiastic">Enthusiastic</option>
                      <option value="formal">Formal</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Length
                    </label>
                    <select
                      value={coverLetterData.length}
                      onChange={(e) => setCoverLetterData({ ...coverLetterData, length: e.target.value as any })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                    >
                      <option value="short">Short (150-200 words)</option>
                      <option value="medium">Medium (200-300 words)</option>
                      <option value="long">Long (300-400 words)</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleGenerateCoverLetter}
                  disabled={isGenerating || !coverLetterData.job_title || !coverLetterData.company || !coverLetterData.job_description}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 disabled:bg-jolyo-400 disabled:cursor-not-allowed transition-colors"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Generate Cover Letter</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Generated Content */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Generated Cover Letter</h2>
                {generatedContent && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => copyToClipboard(generatedContent.cover_letter)}
                      className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => downloadContent(generatedContent.cover_letter, 'cover-letter.txt')}
                      className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {generatedContent ? (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Confidence Score</span>
                      <span className="text-sm font-bold text-jolyo-600">{generatedContent.confidence}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-jolyo-500 to-jolyo-600 h-2 rounded-full"
                        style={{ width: `${generatedContent.confidence}%` }}
                      />
                    </div>
                  </div>

                  <div className="prose max-w-none">
                    <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">
                      {generatedContent.cover_letter}
                    </pre>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">AI Suggestions</h4>
                    <div className="space-y-2">
                      {generatedContent.suggestions.map((suggestion, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5" />
                          <span className="text-sm text-gray-600">{suggestion}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Keywords Used</h4>
                    <div className="flex flex-wrap gap-1">
                      {generatedContent.keywords_used.map((keyword, index) => (
                        <span key={index} className="px-2 py-1 bg-jolyo-100 text-jolyo-700 text-xs rounded-full">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No cover letter generated yet</h3>
                  <p className="text-gray-600">Fill out the form and click "Generate Cover Letter" to get started.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Resume Optimizer */}
        {activeTool === 'resume-optimizer' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <Wand2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Resume Optimizer coming soon</h3>
            <p className="text-gray-600">AI-powered resume optimization tools will be available here.</p>
          </motion.div>
        )}

        {/* Interview Prep */}
        {activeTool === 'interview-prep' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Interview Prep coming soon</h3>
            <p className="text-gray-600">AI-powered interview preparation tools will be available here.</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
