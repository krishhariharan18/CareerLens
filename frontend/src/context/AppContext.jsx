import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState({
    id: 1, // default mock user
    name: 'John Doe',
    email: 'john.doe@example.com',
  });
  
  const [inputMethod, setInputMethod] = useState(''); // 'upload' or 'manual'
  const [analysisData, setAnalysisData] = useState(null); // original input data
  const [analysisResults, setAnalysisResults] = useState(null); // ml output results

  return (
    <AppContext.Provider
      value={{
        userProfile,
        setUserProfile,
        inputMethod,
        setInputMethod,
        analysisData,
        setAnalysisData,
        analysisResults,
        setAnalysisResults,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
