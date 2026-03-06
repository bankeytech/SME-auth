import React, { useState } from 'react';
import LandingPage from './components/auth/LandingPage';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import ForgotPasswordPage from './components/auth/ForgotPasswordPage';
import ResetSentPage from './components/auth/ResetSentPage';
import TwoFactorPage from './components/auth/TwoFactorPage';
import RegistrationSuccessPage from './components/auth/RegistrationSuccessPage';
import Dashboard from './pages/Dashboard';

const AuthenticationFlow = () => {
  const [currentView, setCurrentView] = useState('landing');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    businessName: '',
    phone: '',
    role: 'Business Owner',
    twoFactorCode: ''
  });
  const [errors, setErrors] = useState({});
  const [loginAttempts, setLoginAttempts] = useState(0);

  const resetApp = () => {
    setCurrentView('landing');
    setFormData({
      email: '',
      password: '',
      name: '',
      businessName: '',
      phone: '',
      role: 'Business Owner',
      twoFactorCode: ''
    });
    setLoginAttempts(0);
    setErrors({});
  };

  const props = {
    currentView,
    setCurrentView,
    twoFactorEnabled,
    setTwoFactorEnabled,
    formData,
    setFormData,
    errors,
    setErrors,
    loginAttempts,
    setLoginAttempts,
    resetApp
  };

  return (
    <>
      {currentView === 'landing' && <LandingPage {...props} />}
      {currentView === 'login' && <LoginPage {...props} />}
      {currentView === 'register' && <RegisterPage {...props} />}
      {currentView === 'forgotPassword' && <ForgotPasswordPage {...props} />}
      {currentView === 'resetSent' && <ResetSentPage {...props} />}
      {currentView === 'twoFactor' && <TwoFactorPage {...props} />}
      {currentView === 'registrationSuccess' && <RegistrationSuccessPage {...props} />}
      {currentView === 'dashboard' && <Dashboard {...props} />}
    </>
  );
};

export default AuthenticationFlow;
