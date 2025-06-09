import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Survey } from 'survey-react-ui';
import { Model } from 'survey-core';
import { useForms } from '../contexts/FormsContext';
import { ArrowLeft, CheckCircle, Edit } from 'lucide-react';

const FormRenderer: React.FC = () => {
  const { formId } = useParams<{ formId: string }>();
  const navigate = useNavigate();
  const { getForm, incrementResponses } = useForms();
  const [survey, setSurvey] = useState<Model | null>(null);
  const [loading, setLoading] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [formResults, setFormResults] = useState<Record<string, any>>({});
  const [formTitle, setFormTitle] = useState('');



  useEffect(() => {
    if (!formId) {
      navigate('/forms');
      return;
    }

    const form = getForm(formId);
    if (!form) {
      navigate('/forms');
      return;
    }

    try {
      const surveyJson = JSON.parse(form.json);
      const surveyModel = new Model(surveyJson);
      surveyModel.onComplete.add((sender) => {
        setFormResults(sender.data);
        setIsCompleted(true);
        incrementResponses(formId);
      });

      setSurvey(surveyModel);
      setFormTitle(form.title);
    } catch (error) {
      console.error("Error parsing survey JSON:", error);
    } finally {
      setLoading(false);
    }
  }, [formId, getForm, navigate, incrementResponses]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (isCompleted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate('/forms')}
            className="mr-4 p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{formTitle}</h1>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Form Submitted Successfully</h2>
          <p className="text-gray-600 mb-6">Thank you for completing the form.</p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/forms"
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md font-medium hover:bg-gray-300 transition-colors"
            >
              Back to Forms
            </Link>

            <Link
              to={`/builder/${formId}`}
              className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
            >
              <Edit size={18} className="mr-2" />
              Edit Form
            </Link>
          </div>
        </div>

        {Object.keys(formResults).length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Form Results</h3>
            <div className="space-y-4">
              {Object.entries(formResults).map(([key, value]) => (
                <div key={key} className="border-b border-gray-100 pb-3">
                  <div className="font-medium text-gray-700">{key}</div>
                  <div className="text-gray-600 mt-1">
                    {typeof value === 'object'
                      ? JSON.stringify(value)
                      : String(value)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (!survey) {
    return (
      <div className="text-center p-8">
        <p className="text-red-500">There was a problem loading the form.</p>
        <Link
          to="/forms"
          className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-md"
        >
          Back to Forms
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate('/forms')}
          className="mr-4 p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{formTitle}</h1>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <Survey model={survey} />
      </div>
    </div>
  );
};

export default FormRenderer;