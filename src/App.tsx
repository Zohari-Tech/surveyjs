import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import FormBuilder from './pages/FormBuilder';
import FormRenderer from './pages/FormRenderer';
import FormsList from './pages/FormsList';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/forms\" replace />} />
        <Route path="forms" element={<FormsList />} />
        <Route path="builder/:formId?" element={<FormBuilder />} />
        <Route path="render/:formId" element={<FormRenderer />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;