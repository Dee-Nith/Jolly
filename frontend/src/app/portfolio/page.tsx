'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Navigation from '@/components/layout/Navigation'
import ProjectModal from '@/components/features/ProjectModal'
import SkillModal from '@/components/features/SkillModal'
import { 
  Plus, 
  Edit, 
  Trash2, 
  ExternalLink, 
  Github, 
  Eye,
  Star,
  Calendar,
  Code,
  Palette,
  Database,
  Globe,
  Award,
  TrendingUp,
  Sparkles
} from 'lucide-react'

interface Project {
  id: number
  title: string
  description: string
  project_url?: string
  github_url?: string
  technologies: string[]
  created_at: string
  featured: boolean
}

interface Skill {
  id: number
  name: string
  category: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  years_experience: number
}

export default function PortfolioPage() {
  const [user, setUser] = useState(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('projects')
  const [showAddProject, setShowAddProject] = useState(false)
  const [showAddSkill, setShowAddSkill] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    fetchUserData()
    fetchPortfolioData()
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

  const fetchPortfolioData = async () => {
    // Mock data for now - in real app, fetch from API
    const mockProjects: Project[] = [
      {
        id: 1,
        title: 'E-Commerce Platform',
        description: 'A full-stack e-commerce platform built with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, and admin dashboard.',
        project_url: 'https://ecommerce-demo.com',
        github_url: 'https://github.com/user/ecommerce',
        technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Docker'],
        created_at: '2024-01-15T10:00:00Z',
        featured: true
      },
      {
        id: 2,
        title: 'AI Chat Application',
        description: 'Real-time chat application with AI-powered responses using OpenAI API. Built with Next.js and WebSocket for real-time communication.',
        project_url: 'https://ai-chat-demo.com',
        github_url: 'https://github.com/user/ai-chat',
        technologies: ['Next.js', 'OpenAI', 'WebSocket', 'TypeScript', 'Tailwind'],
        created_at: '2024-02-20T14:30:00Z',
        featured: true
      },
      {
        id: 3,
        title: 'Data Visualization Dashboard',
        description: 'Interactive dashboard for analyzing sales data with charts and real-time updates. Built with D3.js and Python backend.',
        project_url: 'https://dashboard-demo.com',
        github_url: 'https://github.com/user/dashboard',
        technologies: ['D3.js', 'Python', 'FastAPI', 'MongoDB', 'Redis'],
        created_at: '2024-03-10T09:15:00Z',
        featured: false
      }
    ]

    const mockSkills: Skill[] = [
      { id: 1, name: 'React', category: 'Frontend', level: 'expert', years_experience: 4 },
      { id: 2, name: 'TypeScript', category: 'Frontend', level: 'advanced', years_experience: 3 },
      { id: 3, name: 'Node.js', category: 'Backend', level: 'expert', years_experience: 5 },
      { id: 4, name: 'Python', category: 'Backend', level: 'advanced', years_experience: 4 },
      { id: 5, name: 'PostgreSQL', category: 'Database', level: 'advanced', years_experience: 3 },
      { id: 6, name: 'Docker', category: 'DevOps', level: 'intermediate', years_experience: 2 },
      { id: 7, name: 'AWS', category: 'Cloud', level: 'intermediate', years_experience: 2 },
      { id: 8, name: 'Machine Learning', category: 'AI/ML', level: 'intermediate', years_experience: 1 }
    ]

    setProjects(mockProjects)
    setSkills(mockSkills)
    setIsLoading(false)
  }

  const getSkillLevelColor = (level: string) => {
    switch (level) {
      case 'expert': return 'text-green-600 bg-green-100'
      case 'advanced': return 'text-blue-600 bg-blue-100'
      case 'intermediate': return 'text-yellow-600 bg-yellow-100'
      case 'beginner': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Frontend': return <Palette className="w-4 h-4" />
      case 'Backend': return <Code className="w-4 h-4" />
      case 'Database': return <Database className="w-4 h-4" />
      case 'DevOps': return <TrendingUp className="w-4 h-4" />
      case 'Cloud': return <Globe className="w-4 h-4" />
      case 'AI/ML': return <Sparkles className="w-4 h-4" />
      default: return <Code className="w-4 h-4" />
    }
  }

  const handleSaveProject = (project: Project) => {
    if (editingProject) {
      setProjects(projects.map(p => p.id === editingProject.id ? { ...project, id: editingProject.id } : p))
    } else {
      setProjects([...projects, { ...project, id: Date.now() }])
    }
    setEditingProject(null)
  }

  const handleSaveSkill = (skill: Skill) => {
    if (editingSkill) {
      setSkills(skills.map(s => s.id === editingSkill.id ? { ...skill, id: editingSkill.id } : s))
    } else {
      setSkills([...skills, { ...skill, id: Date.now() }])
    }
    setEditingSkill(null)
  }

  const handleEditProject = (project: Project) => {
    setEditingProject(project)
    setShowAddProject(true)
  }

  const handleEditSkill = (skill: Skill) => {
    setEditingSkill(skill)
    setShowAddSkill(true)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-jolyo-50 via-white to-jolyo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-jolyo-500 to-jolyo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Loading your portfolio...</p>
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">My Portfolio</h1>
              <p className="text-gray-600">
                Showcase your projects, skills, and achievements to potential employers
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Eye className="w-4 h-4 mr-2 inline" />
                Preview
              </button>
              <button className="px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors">
                <Edit className="w-4 h-4 mr-2 inline" />
                Edit Profile
              </button>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'projects', name: 'Projects', count: projects.length },
                { id: 'skills', name: 'Skills', count: skills.length },
                { id: 'achievements', name: 'Achievements', count: 0 },
                { id: 'experience', name: 'Experience', count: 0 }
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
        {activeTab === 'projects' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">My Projects</h2>
              <button
                onClick={() => setShowAddProject(true)}
                className="flex items-center px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-jolyo-700 transition-colors">
                          {project.title}
                        </h3>
                        {project.featured && (
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        )}
                      </div>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex items-center space-x-1 ml-2">
                      <button 
                        onClick={() => handleEditProject(project)}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-jolyo-100 text-jolyo-700 text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(project.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.project_url && (
                        <a
                          href={project.project_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 text-gray-400 hover:text-jolyo-600 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'skills' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">My Skills</h2>
              <button
                onClick={() => setShowAddSkill(true)}
                className="flex items-center px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Skill
              </button>
            </div>

            <div className="space-y-6">
              {['Frontend', 'Backend', 'Database', 'DevOps', 'Cloud', 'AI/ML'].map((category) => {
                const categorySkills = skills.filter(skill => skill.category === category)
                if (categorySkills.length === 0) return null

                return (
                  <div key={category} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      {getCategoryIcon(category)}
                      <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                      <span className="bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                        {categorySkills.length}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {categorySkills.map((skill) => (
                        <div key={skill.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-jolyo-300 transition-colors group">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium text-gray-900">{skill.name}</span>
                              <span className={`px-2 py-0.5 text-xs rounded-full ${getSkillLevelColor(skill.level)}`}>
                                {skill.level}
                              </span>
                            </div>
                            <p className="text-sm text-gray-500">
                              {skill.years_experience} year{skill.years_experience !== 1 ? 's' : ''} experience
                            </p>
                          </div>
                          <div className="flex items-center space-x-1 ml-2">
                            <button 
                              onClick={() => handleEditSkill(skill)}
                              className="p-1 text-gray-400 hover:text-gray-600 transition-colors opacity-0 group-hover:opacity-100"
                            >
                              <Edit className="w-3 h-3" />
                            </button>
                            <button className="p-1 text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100">
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}

        {activeTab === 'achievements' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No achievements yet</h3>
            <p className="text-gray-600 mb-6">Add your certifications, awards, and accomplishments</p>
            <button className="px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors">
              <Plus className="w-4 h-4 mr-2 inline" />
              Add Achievement
            </button>
          </motion.div>
        )}

        {activeTab === 'experience' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No experience added yet</h3>
            <p className="text-gray-600 mb-6">Add your work experience and professional background</p>
            <button className="px-4 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 transition-colors">
              <Plus className="w-4 h-4 mr-2 inline" />
              Add Experience
            </button>
          </motion.div>
        )}
      </div>

      {/* Modals */}
      <ProjectModal
        isOpen={showAddProject}
        onClose={() => {
          setShowAddProject(false)
          setEditingProject(null)
        }}
        onSave={handleSaveProject}
        project={editingProject}
      />

      <SkillModal
        isOpen={showAddSkill}
        onClose={() => {
          setShowAddSkill(false)
          setEditingSkill(null)
        }}
        onSave={handleSaveSkill}
        skill={editingSkill}
      />
    </div>
  )
}
