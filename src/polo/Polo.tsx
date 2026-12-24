import { useEffect, useRef } from "react";
import wheelImage from "/img/polo-wheel.webp";
import bodyImage from "/img/polo.webp";
import { useTheme } from "../contexts/themeContext";
import "../styles/Polo.css";
import { createCarMotion } from "./carMotion";

// Rayon du pneu sur le dessin d'origine (164 px sur 2100 px de large).
const TIRE_RATIO = 164 / 2100;

interface PoloProps {
	driving: boolean;
}

export default function Polo({ driving }: PoloProps) {
	const { theme } = useTheme();
	const track = useRef<HTMLDivElement>(null);
	const car = useRef<HTMLDivElement>(null);
	const clock = useRef(0);

	useEffect(() => {
		const trackElement = track.current;
		const carElement = car.current;
		if (!trackElement || !carElement) return;

		let carWidth = carElement.offsetWidth;
		let motion = createCarMotion(trackElement.clientWidth, carWidth);
		let frame = 0;
		let previous = 0;

		const draw = () => {
			if (!motion) return;
			const state = motion.at(clock.current);
			const { style } = carElement;
			style.transform = `translate3d(${state.x}px, 0, 0) scaleX(${state.facingRight ? 1 : -1})`;
			style.setProperty("--pitch", `${-state.pitch}rad`);
			style.setProperty(
				"--spin",
				`${(state.travelled / (carWidth * TIRE_RATIO)) % (2 * Math.PI)}rad`,
			);
			style.setProperty("--brake", state.brake.toFixed(3));
		};

		const tick = (now: number) => {
			// Un onglet resté en arrière-plan ne doit pas faire sauter la voiture.
			if (previous) clock.current += Math.min(0.05, (now - previous) / 1000);
			previous = now;
			draw();
			frame = requestAnimationFrame(tick);
		};

		const observer = new ResizeObserver(() => {
			carWidth = carElement.offsetWidth;
			motion = createCarMotion(trackElement.clientWidth, carWidth);
			draw();
		});
		observer.observe(trackElement);

		if (driving) frame = requestAnimationFrame(tick);
		else draw();

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
		};
	}, [driving]);

	return (
		<div className="polo-track" ref={track} aria-hidden="true">
			<div className={`polo ${theme ? "" : "polo-night"}`} ref={car}>
				<div className="polo-beam" />
				<div className="polo-shadow" />
				<img className="polo-body" src={bodyImage} alt="" />
				<img className="polo-tires" src={bodyImage} alt="" />
				<img className="polo-wheel polo-wheel-rear" src={wheelImage} alt="" />
				<img className="polo-wheel polo-wheel-front" src={wheelImage} alt="" />
				<div className="polo-tail-light" />
				<div className="polo-headlight" />
			</div>
		</div>
	);
}
