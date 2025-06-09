import React, { createContext, useContext, useState, useEffect } from 'react';
import { nanoid } from 'nanoid';

export interface FormData {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  json: string;
  responses: number;
}

interface FormsContextType {
  forms: FormData[];
  getForm: (id: string) => FormData | undefined;
  createForm: (title: string) => FormData;
  updateForm: (id: string, json: string, title?: string) => void;
  deleteForm: (id: string) => void;
  incrementResponses: (id: string) => void;
}

const FormsContext = createContext<FormsContextType | undefined>(undefined);

export const FormsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [forms, setForms] = useState<FormData[]>(() => {
    const savedForms = localStorage.getItem('formcraft-forms');
    return savedForms ? JSON.parse(savedForms) : [];
  });

  useEffect(() => {
    localStorage.setItem('formcraft-forms', JSON.stringify(forms));
  }, [forms]);

  const getForm = (id: string) => {
    return forms.find(form => form.id === id);
  };

  const createForm = (title: string = 'Untitled Form') => {
    const newForm: FormData = {
      id: nanoid(),
      title,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      json: JSON.stringify({
        pages: [
          {
            name: "page1",
            elements: [
              {
                type: "text",
                name: "question1",
                title: "Question 1"
              }
            ]
          }
        ]
      }),
      responses: 0,
    };
    
    setForms(prev => [newForm, ...prev]);
    return newForm;
  };

  const updateForm = (id: string, json: string, title?: string) => {
    setForms(prev => 
      prev.map(form => 
        form.id === id 
          ? { 
              ...form, 
              json, 
              updatedAt: new Date().toISOString(),
              ...(title ? { title } : {})
            } 
          : form
      )
    );
  };

  const deleteForm = (id: string) => {
    setForms(prev => prev.filter(form => form.id !== id));
  };

  const incrementResponses = (id: string) => {
    setForms(prev => 
      prev.map(form => 
        form.id === id 
          ? { ...form, responses: form.responses + 1 } 
          : form
      )
    );
  };

  return (
    <FormsContext.Provider 
      value={{ 
        forms, 
        getForm, 
        createForm, 
        updateForm, 
        deleteForm,
        incrementResponses
      }}
    >
      {children}
    </FormsContext.Provider>
  );
};

export const useForms = () => {
  const context = useContext(FormsContext);
  if (context === undefined) {
    throw new Error('useForms must be used within a FormsProvider');
  }
  return context;
};