import carFinder from "/img/carFinder.jpg";
import desktopPolo from "/img/desktop-polo.png";
import geocode from "/img/geocode.jpg";
import solarSystem from "/img/solar-system.jpg";
import "../styles/Projects.css";
import { useTheme } from "../contexts/themeContext";

interface Project {
	image: string;
	title: string;
	description: string;
	techs: string[];
	link?: { label: string; url: string };
}

const projects: Project[] = [
	{
		image: desktopPolo,
		title: "Desktop Polo",
		description:
			"App macOS qui fait rouler une voiture en bas de l'écran, masquée automatiquement en plein écran. C'est elle qui roule en bas de cette page.",
		techs: ["Swift", "AppKit", "Core Animation"],
	},
	{
		image: geocode,
		title: "Géocode",
		description:
			"Localisation et réservation de bornes de recharge, projet à trois. J'ai pris en charge la réinitialisation de mot de passe et l'accessibilité de la connexion.",
		techs: ["React", "TypeScript", "Express", "MySQL"],
		link: {
			label: "Voir le code",
			url: "https://github.com/WildCodeSchool-2024-09/js-toulouse-geocode",
		},
	},
	{
		image: carFinder,
		title: "CarFinder",
		description:
			"Site de recherche de voitures, projet individuel. Seule la partie front est en ligne.",
		techs: ["React", "TypeScript", "Express", "MySQL"],
		link: {
			label: "Voir le site",
			url: "https://car-finder-with-just-front.vercel.app/",
		},
	},
	{
		image: solarSystem,
		title: "Système solaire",
		description: "Visualisation du système solaire dans le navigateur.",
		techs: ["React", "TypeScript"],
		link: {
			label: "Voir le site",
			url: "https://cedricrighi.github.io/solar-system/",
		},
	},
];

export default function Projects() {
	const { theme } = useTheme();

	return (
		<div
			className="my-projects-container"
			id="projects"
			style={{ backgroundColor: theme ? "#f6f6f6" : "#080548" }}
		>
			<h2>Mes projets</h2>
			<div className="projects-container">
				{projects.map((project) => {
					return (
						<div key={project.title} className="project">
							<img
								src={project.image}
								alt={`Aperçu de ${project.title}`}
								className="project-img"
							/>
							<div
								className="project-description"
								style={{ backgroundColor: theme ? "white" : "#02002f" }}
							>
								<div className="description-first-part">
									<h3 className="project-title">{project.title}</h3>
									<p className="project-text">{project.description}</p>
									<div className="techs">
										{project.techs.map((tech) => {
											return (
												<p key={tech} className="tech">
													{tech}
												</p>
											);
										})}
									</div>
								</div>
								{project.link && (
									<a
										href={project.link.url}
										rel="noreferrer noopener"
										target="_blank"
										style={{ color: theme ? "#005ab4" : "#7cc0ff" }}
									>
										{project.link.label}{" "}
										<svg
											className="external-link-icon"
											viewBox="0 0 14 14"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<title>S'ouvre dans un nouvel onglet</title>
											<path
												d="M11 7.66667V11.6667C11 12.0203 10.8595 12.3594 10.6095 12.6095C10.3594 12.8595 10.0203 13 9.66667 13H2.33333C1.97971 13 1.64057 12.8595 1.39052 12.6095C1.14048 12.3594 1 12.0203 1 11.6667V4.33333C1 3.97971 1.14048 3.64057 1.39052 3.39052C1.64057 3.14048 1.97971 3 2.33333 3H6.33333M9 1H13M13 1V5M13 1L5.66667 8.33333"
												stroke="currentColor"
												strokeWidth="1.6"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
										</svg>
									</a>
								)}
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}
