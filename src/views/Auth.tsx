import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import LoginForm from '../components/LoginForm';

/**
 * Auth view component
 * 
 * A view that handles user authentication including login and registration.
 * This view manages the authentication flow and redirects users to their
 * intended destination after successful authentication.
 * 
 * @example
 * <Auth />
 */
const Auth: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isRegistration, setIsRegistration] = useState(false);

  // Get the intended destination from location state
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/';

  const handleLoginSuccess = () => {
    // Navigate to the intended destination or home page
    navigate(from, { replace: true });
  };

  const handleSwitchToRegister = () => {
    setIsRegistration(!isRegistration);
  };

  return (
    <LoginForm
      onLoginSuccess={handleLoginSuccess}
      onSwitchToRegister={handleSwitchToRegister}
      isRegistration={isRegistration}
    />
  );
};

export default Auth; 