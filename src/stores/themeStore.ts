import { create } from 'zustand';
import { sync, DocumentId } from '@tonk/keepsync';

/**
 * Color scheme interface
 */
export interface ColorScheme {
  backgroundColor: string;
  textColor: string;
}

/**
 * Theme state interface
 */
interface ThemeState {
  // Current color scheme
  colorScheme: ColorScheme;
  
  // Theme actions
  updateColorScheme: (scheme: Partial<ColorScheme>) => void;
  resetToDefault: () => void;
}

/**
 * Default color scheme
 */
const DEFAULT_COLOR_SCHEME: ColorScheme = {
  backgroundColor: '#ffffff',
  textColor: '#000000'
};

/**
 * Theme store using keepsync for cross-client synchronization
 * 
 * This store manages user color scheme preferences and persists them
 * across browser sessions and client connections.
 */
export const useThemeStore = create<ThemeState>(
  sync(
    (set) => ({
      // Initial state
      colorScheme: DEFAULT_COLOR_SCHEME,

      // Update color scheme
      updateColorScheme: (scheme: Partial<ColorScheme>) => {
        set((state) => ({
          colorScheme: {
            ...state.colorScheme,
            ...scheme
          }
        }));
      },

      // Reset to default colors
      resetToDefault: () => {
        set({
          colorScheme: DEFAULT_COLOR_SCHEME
        });
      }
    }),
    {
      docId: 'theme' as DocumentId,
      initTimeout: 30000,
      onInitError: (error) => console.error('Theme store initialization error:', error)
    }
  )
); 