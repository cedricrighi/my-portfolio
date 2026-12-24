import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

interface ThemeContextProps {
	theme: boolean;
	toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

const STORAGE_KEY = "theme";

// Le stockage peut être bloqué par le navigateur : dans ce cas, thème clair.
function readSavedTheme() {
	try {
		return localStorage.getItem(STORAGE_KEY) !== "dark";
	} catch {
		return true;
	}
}

const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [theme, setTheme] = useState<boolean>(readSavedTheme);

	useEffect(() => {
		document.documentElement.style.backgroundColor = theme ? "" : "#02002f";
		try {
			localStorage.setItem(STORAGE_KEY, theme ? "light" : "dark");
		} catch {
			// Le choix reste valable pour la visite en cours.
		}
	}, [theme]);

	const toggleTheme = () => {
		setTheme((prevTheme) => !prevTheme);
	};

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	);
};

function useTheme() {
	const context = useContext(ThemeContext);
	if (context === undefined) {
		throw new Error("useTheme must be used within a ThemeProvider");
	}
	return context;
}

export { ThemeProvider, useTheme };
