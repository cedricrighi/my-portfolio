import { useState } from "react";
import "./App.css";
import HomeScreen from "./components/HomeScreen";
import NavBar from "./components/NavBar";
import { useTheme } from "./contexts/themeContext";
import Polo from "./polo/Polo";

function App() {
	const { theme } = useTheme();
	const [driving, setDriving] = useState(
		() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
	);

	return (
		<div
			className={theme ? "app" : "app app-night"}
			style={{
				backgroundColor: theme ? "white" : "#02002f",
				color: theme ? "black" : "white",
			}}
		>
			<NavBar driving={driving} onToggleDriving={() => setDriving(!driving)} />
			<HomeScreen />
			<Polo driving={driving} />
		</div>
	);
}

export default App;
