import React, { useState, useEffect } from 'react';
import {useUserStore, ColorScheme} from '../../stores/userStore';
import { useAuthStore } from '../../stores/authStore';
import { useSessionStore } from '../../stores/sessionStore';

/**
 * Props for the ColorPicker component
 */
export interface ColorPickerProps {
  /** The current color value (hex format) */
  value: string;
  /** Callback when color changes */
  onChange: (color: string) => void;
  /** Label for the color picker */
  label: string;
  /** Whether the picker is disabled */
  disabled?: boolean;
}

/**
 * A color picker component that provides RGB color selection
 * 
 * This component displays a color input and shows the current color
 * with a preview. It supports hex color values and provides a clean
 * interface for color selection.
 * 
 * @example
 * <ColorPicker
 *   value="#ff0000"
 *   onChange={(color) => setTextColor(color)}
 *   label="Text Color"
 * />
 */
const ColorPicker: React.FC<ColorPickerProps> = ({
  value,
  onChange,
  label,
  disabled = false
}) => {
  const [inputValue, setInputValue] = useState(value);
  const {updateColorScheme} = useUserStore();
  const { setCurrentUser } = useSessionStore();
  //const {updateColorSchemeInternal, currentUser} = useAuthStore();
  const currentUser = useSessionStore((state) => state.currentUser);

  // Update input value when prop changes
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  /**
   * Handle color input change
   */
  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setInputValue(newColor);
    onChange(newColor);
    if (label == 'Text Color') {
      document.documentElement.style.setProperty('--all-text-color', newColor);
      //updateColorSchemeInternal({textColor: newColor});
      currentUser.colorScheme.textColor = newColor;
      setCurrentUser(currentUser); 
      updateColorScheme({textColor: newColor}, currentUser);
    }
    else {
      document.documentElement.style.setProperty('--all-bg-color', newColor);
      //updateColorSchemeInternal({backgroundColor: newColor});
      currentUser.colorScheme.textColor = newColor;
      setCurrentUser(currentUser); 
      updateColorScheme({backgroundColor: newColor}, currentUser);
    }
  };


  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      
      <div className="flex items-center space-x-3">
        {/* Color preview */}
        
        
        {/* Color picker input */}
        <input
          type="color"
          value={inputValue}
          onChange={handleColorChange}
          disabled={disabled}
          className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          title={`Choose ${label.toLowerCase()}`}
        />
      </div>
      
      {/* Validation message */}
      {inputValue && !/^#[0-9A-Fa-f]{6}$/.test(inputValue) && (
        <p className="text-sm text-red-600">
          Please enter a valid hex color (e.g., #ff0000)
        </p>
      )}
    </div>
  );
};

export default ColorPicker; 