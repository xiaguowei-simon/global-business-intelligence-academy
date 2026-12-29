import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useWorkspaceStore } from './store/useWorkspaceStore';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CompaniesPage } from './pages/CompaniesPage';
import { CompanyDetailPage } from './pages/CompanyDetailPage';
import { ComparePage } from './pages/ComparePage';
import { CanvasPage } from './pages/CanvasPage';
import { CoursesPage } from './pages/CoursesPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { ValueChainsPage } from './pages/ValueChainsPage';
import { TimelinePage } from './pages/TimelinePage';
import { FoundersPage } from './pages/FoundersPage';
import { WorkspacePage } from './pages/WorkspacePage';

export const App: React.FC = () => {
  const store = useWorkspaceStore();

  return (
    <HashRouter>
      <Layout store={store}>
        <Routes>
          <Route path="/" element={<HomePage store={store} />} />
          <Route path="/companies" element={<CompaniesPage store={store} />} />
          <Route path="/company/:id" element={<CompanyDetailPage store={store} />} />
          <Route path="/compare" element={<ComparePage store={store} />} />
          <Route path="/canvas" element={<CanvasPage />} />
          <Route path="/courses" element={<CoursesPage store={store} />} />
          <Route path="/cases" element={<CaseStudiesPage store={store} />} />
          <Route path="/chains" element={<ValueChainsPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/founders" element={<FoundersPage />} />
          <Route path="/workspace" element={<WorkspacePage store={store} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
