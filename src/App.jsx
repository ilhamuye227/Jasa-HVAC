import { useEffect, useState } from "react";
import Home from "./pages/Home.jsx";

const getInitialTheme = () => {
  if (typeof window === "undefined") return false;

  const storedTheme = window.localStorage.getItem("ac-service-theme");
  if (storedTheme) return storedTheme === "dark";

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

function App() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem("ac-service-theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  return (
    <Home
      isDarkMode={isDarkMode}
      onToggleTheme={() => setIsDarkMode((currentValue) => !currentValue)}
    />
  );
}

export default App;
