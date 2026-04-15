import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { colors } from "../constants/theme";
import { getItem, saveItem, STORAGE_KEYS } from "../utils/Storage";

type ColorScheme = typeof colors.light;

interface ThemeContextType {
  isDarkMode: boolean
  toggleDarkMode: () => void
  COLORS: ColorScheme
}

const ThemeContext = createContext<undefined | ThemeContextType>(undefined)
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    let isMounted = true

    const loadTheme = async () => {
      try {
        const savedTheme = await getItem(STORAGE_KEYS.THEME);
        if (isMounted && savedTheme !== null) {
          setIsDarkMode(savedTheme === true || savedTheme === "true");
        }
      } catch (error) {
        console.error("Failed to load theme preference:", error);
      }
    };
    loadTheme();
    return () => { isMounted = false; };
  }, []);

  const toggleDarkMode = async () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    await saveItem(STORAGE_KEYS.THEME, newMode)
  };

  const COLORS = isDarkMode ? colors.dark : colors.light;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, COLORS }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context;
}

export default useTheme