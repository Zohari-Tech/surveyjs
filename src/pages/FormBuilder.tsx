import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SurveyCreator, SurveyCreatorComponent } from 'survey-creator-react';
import { Serializer } from 'survey-core';
import { useForms } from '../contexts/FormsContext';
import { ArrowLeft, Save, Play } from 'lucide-react';

// Register custom properties
Serializer.addProperty("question", {
  name: "isRequired",
  default: false,
  category: "general",
  visibleIndex: 3
});

const FormBuilder: React.FC = () => {
  const { formId } = useParams<{ formId?: string }>();
  const navigate = useNavigate();
  const { getForm, createForm, updateForm } = useForms();
  const [creator, setCreator] = useState<SurveyCreator | null>(null);
  const [loading, setLoading] = useState(true);
  const [formTitle, setFormTitle] = useState('');
  
  useEffect(() => {
    const options = {
      showLogicTab: true,
      isAutoSave: false,
      showTranslationTab: false,
      showEmbeddedSurveyTab: false,
    };
    
    const surveyCreator = new SurveyCreator(options);
    surveyCreator.haveCommercialLicense = true;
    surveyCreator.saveSurveyFunc = () => {
      const json = surveyCreator.text;
      if (formId) {
        updateForm(formId, json, surveyCreator.survey.title);
      } else {
        const newForm = createForm(surveyCreator.survey.title || 'Untitled Form');
        updateForm(newForm.id, json, surveyCreator.survey.title);
        navigate(`/builder/${newForm.id}`, { replace: true });
      }
    };

    setCreator(surveyCreator);
  }, [formId, createForm, updateForm, navigate]);
  
  useEffect(() => {
    if (!creator) return;
    
    if (formId) {
      const form = getForm(formId);
      if (form) {
        try {
          creator.text = form.json;
          setFormTitle(form.title);
        } catch (error) {
          console.error("Error loading form:", error);
        }
      } else {
        navigate('/forms');
      }
    } else {
      setFormTitle('New Form');
    }
    
    setLoading(false);
  }, [creator, formId, getForm, navigate]);
  
  const handleSave = () => {
    if (creator) {
      creator.saveSurveyFunc();
    }
  };
  
  const handlePreview = () => {
    if (!formId || !creator) return;
    
    // First save, then navigate to preview
    creator.saveSurveyFunc();
    navigate(`/render/${formId}`);
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div className="flex items-center">
          <button 
            onClick={() => navigate('/forms')}
            className="mr-4 p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{formTitle}</h1>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
          >
            <Save size={18} className="mr-2" />
            Save
          </button>
          
          {formId && (
            <button
              onClick={handlePreview}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 transition-colors"
            >
              <Play size={18} className="mr-2" />
              Preview
            </button>
          )}
        </div>
      </div>
      
      <div className="survey-creator-container border border-gray-200 rounded-lg overflow-hidden bg-white flex-grow min-h-[600px]">
        {creator && <SurveyCreatorComponent creator={creator} />}
      </div>
    </div>
  );
};

export default FormBuilder;