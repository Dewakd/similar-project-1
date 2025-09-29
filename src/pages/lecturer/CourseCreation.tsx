import React, { useState } from 'react';
import { Save, Plus, X, Upload, Eye, ArrowLeft, BookOpen, Users, Clock, Target, Settings, FileText, Video, Image, Link } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { Select } from '../../../components/ui/Select';
import { Badge } from '../../../components/ui/Badge';
import { Layout, Header, Container, Grid } from '../../../components/ui/Layout';
import { Form, FormField, FormInput, FormTextarea, FormSelect } from '../../../components/ui/Form';

// Mock data for form options
const categoryOptions = [
  { value: 'programming', label: 'Programming' },
  { value: 'web-development', label: 'Web Development' },
  { value: 'data-science', label: 'Data Science' },
  { value: 'mobile-development', label: 'Mobile Development' },
  { value: 'database', label: 'Database' },
  { value: 'ai-ml', label: 'AI/Machine Learning' },
  { value: 'cybersecurity', label: 'Cybersecurity' },
  { value: 'cloud-computing', label: 'Cloud Computing' },
  { value: 'devops', label: 'DevOps' },
  { value: 'other', label: 'Other' }
];

const difficultyOptions = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' }
];

const accessTypeOptions = [
  { value: 'public', label: 'Public - Anyone can enroll' },
  { value: 'restricted', label: 'Restricted - Requires approval' },
  { value: 'private', label: 'Private - Invitation only' }
];

interface LearningUnit {
  id: string;
  title: string;
  description: string;
  type: 'lesson' | 'assignment' | 'quiz' | 'project';
  estimatedTime: number;
  order: number;
  isRequired: boolean;
}

interface CourseFormData {
  title: string;
  description: string;
  shortDescription: string;
  category: string;
  difficulty: string;
  accessType: string;
  maxStudents: number;
  estimatedDuration: string;
  prerequisites: string[];
  learningObjectives: string[];
  tags: string[];
  thumbnail: File | null;
  syllabus: File | null;
  learningUnits: LearningUnit[];
}

const CourseCreation: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<CourseFormData>({
    title: '',
    description: '',
    shortDescription: '',
    category: '',
    difficulty: '',
    accessType: 'public',
    maxStudents: 50,
    estimatedDuration: '',
    prerequisites: [],
    learningObjectives: [''],
    tags: [],
    thumbnail: null,
    syllabus: null,
    learningUnits: []
  });
  
  const [newPrerequisite, setNewPrerequisite] = useState('');
  const [newTag, setNewTag] = useState('');
  const [newUnit, setNewUnit] = useState<Partial<LearningUnit>>({
    title: '',
    description: '',
    type: 'lesson',
    estimatedTime: 60,
    isRequired: true
  });

  const steps = [
    { id: 1, title: 'Basic Information', description: 'Course title, description, and category' },
    { id: 2, title: 'Course Settings', description: 'Access control, prerequisites, and objectives' },
    { id: 3, title: 'Learning Units', description: 'Structure your course content' },
    { id: 4, title: 'Review & Publish', description: 'Final review before publishing' }
  ];

  const handleInputChange = (field: keyof CourseFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addPrerequisite = () => {
    if (newPrerequisite.trim()) {
      setFormData(prev => ({
        ...prev,
        prerequisites: [...prev.prerequisites, newPrerequisite.trim()]
      }));
      setNewPrerequisite('');
    }
  };

  const removePrerequisite = (index: number) => {
    setFormData(prev => ({
      ...prev,
      prerequisites: prev.prerequisites.filter((_, i) => i !== index)
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (index: number) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index)
    }));
  };

  const addLearningObjective = () => {
    setFormData(prev => ({
      ...prev,
      learningObjectives: [...prev.learningObjectives, '']
    }));
  };

  const updateLearningObjective = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      learningObjectives: prev.learningObjectives.map((obj, i) => i === index ? value : obj)
    }));
  };

  const removeLearningObjective = (index: number) => {
    setFormData(prev => ({
      ...prev,
      learningObjectives: prev.learningObjectives.filter((_, i) => i !== index)
    }));
  };

  const addLearningUnit = () => {
    if (newUnit.title && newUnit.description) {
      const unit: LearningUnit = {
        id: Date.now().toString(),
        title: newUnit.title,
        description: newUnit.description,
        type: newUnit.type || 'lesson',
        estimatedTime: newUnit.estimatedTime || 60,
        order: formData.learningUnits.length + 1,
        isRequired: newUnit.isRequired || true
      };
      
      setFormData(prev => ({
        ...prev,
        learningUnits: [...prev.learningUnits, unit]
      }));
      
      setNewUnit({
        title: '',
        description: '',
        type: 'lesson',
        estimatedTime: 60,
        isRequired: true
      });
    }
  };

  const removeLearningUnit = (id: string) => {
    setFormData(prev => ({
      ...prev,
      learningUnits: prev.learningUnits.filter(unit => unit.id !== id)
    }));
  };

  const handleSubmit = () => {
    // In real app, this would submit to API
    console.log('Course data:', formData);
    alert('Course created successfully!');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <FormField label="Course Title" required>
                <Input
                  placeholder="Enter course title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                />
              </FormField>
              
              <FormField label="Short Description" required>
                <Input
                  placeholder="Brief description for course cards (max 100 characters)"
                  value={formData.shortDescription}
                  onChange={(e) => handleInputChange('shortDescription', e.target.value)}
                  maxLength={100}
                />
              </FormField>
              
              <FormField label="Full Description" required>
                <Textarea
                  placeholder="Detailed course description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={6}
                />
              </FormField>
              
              <Grid columns={2} gap={6}>
                <FormField label="Category" required>
                  <Select
                    options={categoryOptions}
                    value={formData.category}
                    onChange={(value) => handleInputChange('category', value)}
                    placeholder="Select category"
                  />
                </FormField>
                
                <FormField label="Difficulty Level" required>
                  <Select
                    options={difficultyOptions}
                    value={formData.difficulty}
                    onChange={(value) => handleInputChange('difficulty', value)}
                    placeholder="Select difficulty"
                  />
                </FormField>
              </Grid>
              
              <FormField label="Estimated Duration">
                <Input
                  placeholder="e.g., 8 weeks, 40 hours"
                  value={formData.estimatedDuration}
                  onChange={(e) => handleInputChange('estimatedDuration', e.target.value)}
                />
              </FormField>
              
              <FormField label="Course Thumbnail">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload course thumbnail (recommended: 1200x675px)</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Choose File
                  </Button>
                </div>
              </FormField>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <FormField label="Access Type" required>
              <Select
                options={accessTypeOptions}
                value={formData.accessType}
                onChange={(value) => handleInputChange('accessType', value)}
                placeholder="Select access type"
              />
            </FormField>
            
            <FormField label="Maximum Students">
              <Input
                type="number"
                placeholder="Enter maximum number of students"
                value={formData.maxStudents}
                onChange={(e) => handleInputChange('maxStudents', parseInt(e.target.value) || 0)}
              />
            </FormField>
            
            <FormField label="Prerequisites">
              <div className="space-y-3">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Add prerequisite"
                    value={newPrerequisite}
                    onChange={(e) => setNewPrerequisite(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addPrerequisite()}
                  />
                  <Button onClick={addPrerequisite} variant="outline">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.prerequisites.map((prereq, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                      <span>{prereq}</span>
                      <button onClick={() => removePrerequisite(index)}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </FormField>
            
            <FormField label="Learning Objectives" required>
              <div className="space-y-3">
                {formData.learningObjectives.map((objective, index) => (
                  <div key={index} className="flex space-x-2">
                    <Input
                      placeholder={`Learning objective ${index + 1}`}
                      value={objective}
                      onChange={(e) => updateLearningObjective(index, e.target.value)}
                    />
                    {formData.learningObjectives.length > 1 && (
                      <Button 
                        onClick={() => removeLearningObjective(index)} 
                        variant="outline"
                        size="sm"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button onClick={addLearningObjective} variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Objective
                </Button>
              </div>
            </FormField>
            
            <FormField label="Tags">
              <div className="space-y-3">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Add tag"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                  />
                  <Button onClick={addTag} variant="outline">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="flex items-center space-x-1">
                      <span>{tag}</span>
                      <button onClick={() => removeTag(index)}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </FormField>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-900 mb-2">Learning Units Structure</h3>
              <p className="text-sm text-blue-700">
                Create the learning units that will make up your course. Each unit can be a lesson, assignment, quiz, or project.
              </p>
            </div>
            
            {/* Add New Unit Form */}
            <div className="border rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add Learning Unit</h3>
              <div className="grid grid-cols-1 gap-4">
                <Grid columns={2} gap={4}>
                  <FormField label="Unit Title" required>
                    <Input
                      placeholder="Enter unit title"
                      value={newUnit.title || ''}
                      onChange={(e) => setNewUnit(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </FormField>
                  
                  <FormField label="Unit Type" required>
                    <Select
                      options={[
                        { value: 'lesson', label: 'Lesson' },
                        { value: 'assignment', label: 'Assignment' },
                        { value: 'quiz', label: 'Quiz' },
                        { value: 'project', label: 'Project' }
                      ]}
                      value={newUnit.type || 'lesson'}
                      onChange={(value) => setNewUnit(prev => ({ ...prev, type: value as any }))}
                    />
                  </FormField>
                </Grid>
                
                <FormField label="Description" required>
                  <Textarea
                    placeholder="Describe what students will learn in this unit"
                    value={newUnit.description || ''}
                    onChange={(e) => setNewUnit(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </FormField>
                
                <Grid columns={2} gap={4}>
                  <FormField label="Estimated Time (minutes)">
                    <Input
                      type="number"
                      placeholder="60"
                      value={newUnit.estimatedTime || 60}
                      onChange={(e) => setNewUnit(prev => ({ ...prev, estimatedTime: parseInt(e.target.value) || 60 }))}
                    />
                  </FormField>
                  
                  <FormField label="Required">
                    <Select
                      options={[
                        { value: 'true', label: 'Required' },
                        { value: 'false', label: 'Optional' }
                      ]}
                      value={newUnit.isRequired ? 'true' : 'false'}
                      onChange={(value) => setNewUnit(prev => ({ ...prev, isRequired: value === 'true' }))}
                    />
                  </FormField>
                </Grid>
                
                <Button onClick={addLearningUnit} variant="primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Unit
                </Button>
              </div>
            </div>
            
            {/* Existing Units */}
            {formData.learningUnits.length > 0 && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Course Structure</h3>
                <div className="space-y-3">
                  {formData.learningUnits.map((unit, index) => (
                    <div key={unit.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                            <h4 className="text-sm font-medium text-gray-900">{unit.title}</h4>
                            <Badge variant="outline" size="sm">{unit.type}</Badge>
                            {unit.isRequired && (
                              <Badge variant="error" size="sm">Required</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{unit.description}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            Estimated time: {unit.estimatedTime} minutes
                          </p>
                        </div>
                        <Button 
                          onClick={() => removeLearningUnit(unit.id)} 
                          variant="ghost" 
                          size="sm"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
        
      case 4:
        return (
          <div className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-green-900 mb-2">Ready to Publish</h3>
              <p className="text-sm text-green-700">
                Review your course details below. Once published, students will be able to discover and enroll in your course.
              </p>
            </div>
            
            {/* Course Summary */}
            <div className="border rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Course Summary</h3>
              
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Basic Information</h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <p><span className="font-medium">Title:</span> {formData.title}</p>
                    <p><span className="font-medium">Category:</span> {formData.category}</p>
                    <p><span className="font-medium">Difficulty:</span> {formData.difficulty}</p>
                    <p><span className="font-medium">Duration:</span> {formData.estimatedDuration}</p>
                    <p><span className="font-medium">Max Students:</span> {formData.maxStudents}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Learning Objectives</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <ul className="list-disc list-inside space-y-1">
                      {formData.learningObjectives.filter(obj => obj.trim()).map((objective, index) => (
                        <li key={index} className="text-sm">{objective}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Course Structure</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm mb-2">
                      <span className="font-medium">{formData.learningUnits.length}</span> learning units
                    </p>
                    <div className="space-y-1">
                      {formData.learningUnits.map((unit, index) => (
                        <div key={unit.id} className="flex items-center justify-between text-sm">
                          <span>#{index + 1} {unit.title}</span>
                          <Badge variant="outline" size="sm">{unit.type}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {formData.tags.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map((tag, index) => (
                        <Badge key={index} variant="outline">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <Layout variant="default">
      <Header
        title="Create New Course"
        subtitle="Build an engaging learning experience for your students"
        actions={
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        }
      />

      <Container>
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                  currentStep >= step.id 
                    ? 'bg-blue-600 border-blue-600 text-white' 
                    : 'border-gray-300 text-gray-500'
                }`}>
                  {currentStep > step.id ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${
                    currentStep >= step.id ? 'text-blue-600' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.id ? 'bg-blue-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900">
              {steps[currentStep - 1].title}
            </h2>
            <p className="text-sm text-gray-600">
              {steps[currentStep - 1].description}
            </p>
          </div>
          
          <div className="p-6">
            {renderStepContent()}
          </div>
          
          {/* Navigation Buttons */}
          <div className="px-6 py-4 border-t flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
              disabled={currentStep === 1}
            >
              Previous
            </Button>
            
            <div className="flex space-x-3">
              <Button variant="outline">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              
              {currentStep < steps.length ? (
                <Button 
                  variant="primary" 
                  onClick={() => setCurrentStep(prev => Math.min(steps.length, prev + 1))}
                >
                  Next
                </Button>
              ) : (
                <Button variant="primary" onClick={handleSubmit}>
                  <Save className="h-4 w-4 mr-2" />
                  Publish Course
                </Button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Layout>
  );
};

export default CourseCreation;