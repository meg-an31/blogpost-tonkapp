import React, { useEffect } from 'react';
import { useThemeStore } from '../../stores/themeStore';

/**
 * Props for the ThemeProvider component
 */
export interface ThemeProviderProps {
  /** The children components to wrap with theme styling */
  children: React.ReactNode;
}

/**
 * Theme provider component that applies color scheme to the entire app
 * 
 * This component applies the current color scheme from the theme store
 * to the document body, ensuring consistent theming across the application.
 * 
 * @example
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 */
const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const { colorScheme } = useThemeStore();

  // Apply color scheme to document body
  useEffect(() => {
    const body = document.body;
    
    // Apply background color
    body.style.backgroundColor = colorScheme.backgroundColor;
    body.style.color = colorScheme.textColor;
    
    // Add CSS custom properties for use in components
    body.style.setProperty('--bg-color', colorScheme.backgroundColor);
    body.style.setProperty('--text-color', colorScheme.textColor);
    
    // Cleanup function
    return () => {
      body.style.backgroundColor = '';
      body.style.color = '';
      body.style.removeProperty('--bg-color');
      body.style.removeProperty('--text-color');
    };
  }, [colorScheme]);

  return <>{children}</>;
};

export default ThemeProvider; 