'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Code, Palette, Database, TrendingUp, Globe, Sparkles } from 'lucide-react'

interface Skill {
  id?: number
  name: string
  category: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  years_experience: number
}

interface SkillModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (skill: Skill) => void
  skill?: Skill | null
}

const categories = [
  { id: 'Frontend', name: 'Frontend', icon: Palette },
  { id: 'Backend', name: 'Backend', icon: Code },
  { id: 'Database', name: 'Database', icon: Database },
  { id: 'DevOps', name: 'DevOps', icon: TrendingUp },
  { id: 'Cloud', name: 'Cloud', icon: Globe },
  { id: 'AI/ML', name: 'AI/ML', icon: Sparkles }
]

const levels = [
  { id: 'beginner', name: 'Beginner', color: 'text-gray-600 bg-gray-100' },
  { id: 'intermediate', name: 'Intermediate', color: 'text-yellow-600 bg-yellow-100' },
  { id: 'advanced', name: 'Advanced', color: 'text-blue-600 bg-blue-100' },
  { id: 'expert', name: 'Expert', color: 'text-green-600 bg-green-100' }
]

export default function SkillModal({ 
  isOpen, 
  onClose, 
  onSave, 
  skill 
}: SkillModalProps) {
  const [formData, setFormData] = useState<Skill>({
    name: skill?.name || '',
    category: skill?.category || 'Frontend',
    level: skill?.level || 'intermediate',
    years_experience: skill?.years_experience || 1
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

  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId)
    const Icon = category?.icon || Code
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
          className="bg-white rounded-2xl shadow-2xl max-w-lg w-full"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {skill ? 'Edit Skill' : 'Add New Skill'}
              </h2>
              <p className="text-gray-600">Add your technical skills and expertise</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Skill Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Skill Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent"
                  placeholder="e.g., React, Python, AWS"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {categories.map((category) => {
                    const Icon = category.icon
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, category: category.id })}
                        className={`flex items-center space-x-2 p-3 border rounded-lg transition-colors ${
                          formData.category === category.id
                            ? 'border-jolyo-500 bg-jolyo-50 text-jolyo-700'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{category.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Skill Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Skill Level *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {levels.map((level) => (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, level: level.id as any })}
                      className={`flex items-center justify-center p-3 border rounded-lg transition-colors ${
                        formData.level === level.id
                          ? 'border-jolyo-500 bg-jolyo-50 text-jolyo-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <span className="text-sm font-medium">{level.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Years of Experience */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Years of Experience *
                </label>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ 
                      ...formData, 
                      years_experience: Math.max(0, formData.years_experience - 1) 
                    })}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={formData.years_experience}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      years_experience: parseInt(e.target.value) || 0 
                    })}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-jolyo-500 focus:border-transparent text-center"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ 
                      ...formData, 
                      years_experience: Math.min(50, formData.years_experience + 1) 
                    })}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <X className="w-4 h-4 rotate-45" />
                  </button>
                </div>
              </div>

              {/* Preview */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Preview</h4>
                <div className="flex items-center space-x-2">
                  {getCategoryIcon(formData.category)}
                  <span className="font-medium text-gray-900">{formData.name}</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    levels.find(l => l.id === formData.level)?.color || 'text-gray-600 bg-gray-100'
                  }`}>
                    {levels.find(l => l.id === formData.level)?.name}
                  </span>
                  <span className="text-sm text-gray-500">
                    {formData.years_experience} year{formData.years_experience !== 1 ? 's' : ''}
                  </span>
                </div>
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
              disabled={isSubmitting || !formData.name}
              className="px-6 py-2 bg-jolyo-600 text-white rounded-lg hover:bg-jolyo-700 disabled:bg-jolyo-400 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Code className="w-4 h-4 mr-2" />
                  {skill ? 'Update Skill' : 'Add Skill'}
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
