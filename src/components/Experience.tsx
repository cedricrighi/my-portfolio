import ridersMap1 from "/img/ridersmap-1.webp";
import ridersMap2 from "/img/ridersmap-2.webp";
import sombreSoiree1 from "/img/sombresoiree-1.webp";
import sombreSoiree2 from "/img/sombresoiree-2.webp";
import "../styles/Experience.css";

const apps = [
	{
		name: "Sombre Soirée",
		className: "app-sombre",
		pitch: "Jeux de soirée entre amis, téléchargés plus de 300 000 fois.",
		screens: [
			{ src: sombreSoiree1, alt: "Écran d'accueil de Sombre Soirée" },
			{ src: sombreSoiree2, alt: "Les jeux proposés dans Sombre Soirée" },
		],
		appStore: "https://apps.apple.com/fr/app/id1513892419",
		googlePlay:
			"https://play.google.com/store/apps/details?id=app.sombresoiree",
	},
	{
		name: "RidersMap",
		className: "app-riders",
		pitch: "La carte de plus de 5 000 skateparks et pumptracks dans le monde.",
		screens: [
			{ src: ridersMap1, alt: "Carte des spots dans RidersMap" },
			{ src: ridersMap2, alt: "Fiche d'un skatepark dans RidersMap" },
		],
		appStore: "https://apps.apple.com/fr/app/id1605864849",
		googlePlay: "https://play.google.com/store/apps/details?id=app.ridersmap",
	},
];

const missions = [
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
		<section id="experience" className="experience-container">
			<h2>Ce que je fais chez Noctalis</h2>
			<p className="experience-lead">
				Je travaille sur les deux applis de l'agence, faites en React Native.
				J'y ai participé à la migration de JavaScript vers TypeScript, refait
				les panneaux d'administration avec Vite et ajouté des fonctionnalités :
				abonnements, authentification, jeux.
			</p>
			<div className="apps">
				{apps.map((app) => (
					<article key={app.name} className={`app-card ${app.className}`}>
						<div className="app-screens">
							{app.screens.map((screen) => (
								<img
									key={screen.src}
									src={screen.src}
									alt={screen.alt}
									width="560"
									height="1215"
									loading="lazy"
								/>
							))}
						</div>
						<div className="app-text">
							<h3>{app.name}</h3>
							<p>{app.pitch}</p>
							<div className="app-links">
								<a
									href={app.appStore}
									target="_blank"
									rel="noreferrer noopener"
								>
									App Store
								</a>
								<a
									href={app.googlePlay}
									target="_blank"
									rel="noreferrer noopener"
								>
									Google Play
								</a>
							</div>
						</div>
					</article>
				))}
			</div>
			<div className="missions">
				{missions.map((mission) => (
					<div key={mission.title} className="mission">
						<h3>{mission.title}</h3>
						<p className="mission-text">{mission.text}</p>
						<div className="techs">
							{mission.techs.map((tech) => (
								<p key={tech}>{tech}</p>
							))}
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
