import "../styles/Experience.css";

const missions = [
	{
		title: "RidersMap et Sombre Soirée",
		techs: ["React Native", "TypeScript", "Vite"],
		text: "Migration de la majeure partie du code de JavaScript vers TypeScript, refonte des panneaux d'administration et nouvelles fonctionnalités : abonnements, authentification, jeux.",
	},
	{
		title: "Socle applicatif AWS",
		techs: ["React", "Lambda", "DynamoDB", "CDK"],
		text: "Développement du socle commun aux futures applications de l'agence : rôles et permissions, refonte de l'interface, publication en packages.",
	},
	{
		title: "IA interne",
		techs: ["TypeScript", "Amazon Bedrock"],
		text: "API d'assistant IA qui s'appuie sur le contexte des clients de l'agence.",
	},
	{
		title: "Sites web",
		techs: ["Next.js", "HTML / CSS"],
		text: "Refonte du site de l'agence et des pages de présentation des deux applis, création du site d'une photographe.",
	},
];

export default function Experience() {
	return (
		<div id="experience" className="experience-container">
			<h2>Expérience</h2>
			<div className="experience-content">
				<h3>Apprenti développeur chez Noctalis</h3>
				<p className="experience-date">Depuis octobre 2025, en alternance</p>
				<div className="missions">
					{missions.map((mission) => (
						<div key={mission.title} className="mission">
							<h4>{mission.title}</h4>
							<div className="techs">
								{mission.techs.map((tech) => (
									<p key={tech}>{tech}</p>
								))}
							</div>
							<p className="mission-text">{mission.text}</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
