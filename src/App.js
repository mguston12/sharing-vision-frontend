import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import '@coreui/coreui/dist/css/coreui.min.css'; 

import Dashboard from './pages/Dashboard';
import ArticleForm from './pages/ArticleForm';
import Preview from './pages/Preview';
import { CHeader, CContainer, CNav, CNavItem, CNavLink } from '@coreui/react';

function App() {
  return (
    <Router>
      <CHeader position="sticky" className="mb-4">
        <CContainer fluid>
          <CNav className="me-auto">
            <CNavItem>
              <CNavLink as={Link} to="/" active>Dashboard</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink as={Link} to="/add-new">Add New</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink as={Link} to="/preview">Preview</CNavLink>
            </CNavItem>
          </CNav>
        </CContainer>
      </CHeader>
      
      <CContainer fluid>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add-new" element={<ArticleForm />} />
          <Route path="/edit/:id" element={<ArticleForm />} /> 
          <Route path="/preview" element={<Preview />} />
        </Routes>
      </CContainer>
    </Router>
  );
}

export default App;