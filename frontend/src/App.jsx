import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import GetStarted from './pages/GetStarted';
import UploadResume from './pages/UploadResume';
import ManualEntry from './pages/ManualEntry';
import Analyzing from './pages/Analyzing';
import Results from './pages/Results';
import Profile from './pages/Profile';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col relative">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/get-started" element={<GetStarted />} />
              <Route path="/upload-resume" element={<UploadResume />} />
              <Route path="/manual-entry" element={<ManualEntry />} />
              <Route path="/analyzing" element={<Analyzing />} />
              <Route path="/results" element={<Results />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
