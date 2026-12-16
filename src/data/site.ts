export interface NavItem {
	label: string;
	href: string;
}

export interface AudienceItem {
	title: string;
	body: string;
}

export interface Pillar {
	id: string;
	number: string;
	title: string;
	subtitle: string;
	lead: string;
	points: string[];
	forWho: string;
}

export interface FaqItem {
	question: string;
	answer: string;
}

export const site = {
	name: 'DoubleQlic',
	email: 'hello@doubleqlic.com',
	tagline: 'Agence web & IA · sites, apps, visibilité',
	description:
		'DoubleQlic conçoit des sites et des applications, remet les sites existants à niveau et utilise l’IA pour rendre votre présence en ligne visible.',
	year: new Date().getFullYear(),
} as const;

export const mailto = (subject: string) =>
	`mailto:${site.email}?subject=${encodeURIComponent(`${subject} : DoubleQlic`)}`;

export const projectMailto = mailto('Nouveau projet');

export const nav: NavItem[] = [
	{ label: 'Services', href: '#services' },
	{ label: 'Offre de lancement', href: '#offre' },
	{ label: 'FAQ', href: '#faq' },
];

export const navCta = 'Parler de mon projet';

export const hero = {
	kicker: 'Agence web & IA · pour tous les métiers',
	title: 'Un besoin\u202F?',
	titleItems: [
		'un site web',
		'une app mobile',
		'une automatisation',
		'une refonte',
		'plus de visibilité',
	],
	sub: 'Vous gardez votre métier. On s’occupe du reste\u00A0— et on vous explique tout.',
	note: 'L’IA utile, pas l’IA spectacle.',
};

export const prompt = {
	label: 'Votre projet, en une phrase.',
	hint: 'Pas besoin d’être technique. Une phrase suffit.',
	placeholder: 'Refondre mon site et le rendre visible sur Google.',
	samples: [
		'Refondre mon site et le rendre visible sur Google.',
		'Créer une application pour mes clients.',
		'Un site vitrine pour mon cabinet.',
		'Auditer ma visibilité en ligne.',
	],
	note: 'L’IA nous aide à cadrer. Vous gardez la main.',
	sendLabel: 'Envoyer mon brief',
	sendError: 'Écrivez votre projet en une phrase avant d’envoyer.',
	suggestions: [
		{ label: 'Un site', value: 'Je veux un site pour mon activité.' },
		{ label: 'Une app', value: 'Je veux une application pour mes clients.' },
		{ label: 'Une refonte', value: 'Je veux refondre mon site existant.' },
		{
			label: 'Un audit de visibilité',
			value: 'Je veux auditer ma visibilité en ligne.',
		},
	],
};

export const audience = {
	label: 'Pour qui',
	title: 'Pas besoin d’être technique.',
	lead: 'On travaille avec des indépendants, des TPE, des associations, des créateurs et des équipes marketing. Chacun arrive avec son métier ; on s’occupe du web, de l’IA et de la visibilité.',
	items: [
		{
			title: 'Indépendants',
			body: 'Un site qui vous ressemble, sans y passer vos soirées.',
		},
		{
			title: 'TPE & PME',
			body: 'Un outil clair pour vendre, recruter ou informer.',
		},
		{
			title: 'Associations',
			body: 'Une présence lisible, simple à mettre à jour.',
		},
		{
			title: 'Créateurs & équipes',
			body: 'Une base solide pour publier, tester et grandir.',
		},
	] as AudienceItem[],
	platforms: 'Plateformes & CMS',
};

export const services = {
	label: 'Services',
	title: 'Créer, rendre visible, faire durer.',
	lead: 'Trois façons d’avancer, selon ce qui existe déjà.',
	items: [
		{
			id: 'creer',
			number: '01',
			title: 'Créer',
			subtitle: 'Sites, apps, outils.',
			lead: 'Un site vitrine, une application, un espace client. On conçoit l’outil qui sert votre activité, pas celui qui impressionne.',
			points: [
				'Sites sur mesure',
				'Applications web',
				'Design & contenu',
				'Performance & accessibilité',
			],
			forWho: 'Vous partez de zéro, ou votre outil ne suit plus.',
		},
		{
			id: 'visible',
			number: '02',
			title: 'Rendre visible',
			subtitle: 'SEO, contenu, IA.',
			lead: 'Un site que personne ne trouve ne sert à rien. On structure votre contenu, votre référencement et vos automatisations.',
			points: [
				'Audit de visibilité',
				'Contenus & SEO',
				'IA pour produire et tester',
				'Suivi & mesure',
			],
			forWho: 'Vous existez, mais on ne vous trouve pas.',
		},
		{
			id: 'durer',
			number: '03',
			title: 'Faire durer',
			subtitle: 'Refonte, maintenance, formation.',
			lead: 'On reprend l’existant sans perdre ce qui marche, puis on vous rend autonomes.',
			points: [
				'Refonte sans perte',
				'Migration & URLs',
				'Maintenance',
				'Formation',
			],
			forWho: 'Votre site a vieilli, ou dépend de quelqu’un.',
		},
	] as Pillar[],
};

export const offer = {
	label: 'Offre de lancement',
	title: 'Votre site web à',
	price: '500 €',
	body: 'Conception et mise en ligne comprises, pour lancer votre activité sans attendre.',
	cta: 'En parler',
	href: '#contact',
};

export const faq = {
	label: 'FAQ',
	title: 'Les questions qui reviennent.',
	lead: 'Ce qu’on peut décider avant de commencer.',
	items: [
		{
			question: 'Je ne suis pas technique, c’est un problème ?',
			answer:
				'Non. On part de votre métier, pas de la technique. On explique ce qu’on fait et pourquoi.',
		},
		{
			question: 'Combien de temps pour un projet ?',
			answer:
				'On date le calendrier au démarrage. Un site vitrine se compte en semaines, une application ou une refonte dépend du périmètre.',
		},
		{
			question: 'Combien ça coûte ?',
			answer:
				'Pendant l’offre de lancement, un site web est proposé à 500 €. Au-delà, le devis est établi après le cadrage, à partir du périmètre réel.',
		},
		{
			question: 'Je garde mon référencement ?',
			answer:
				'Oui, si on le prépare. Les URLs sont inventoriées et redirigées quand elles changent. Les redirections sont testées avant la mise en ligne.',
		},
		{
			question: 'Mes données sont-elles utilisées ?',
			answer:
				'On choisit les outils, on limite les données au nécessaire et on documente ce qui est automatisé. Vous gardez la main.',
		},
	] as FaqItem[],
};

export const closing = {
	label: 'Contact',
	title: 'Un site, une app, une idée à rendre visible ?',
	sub: 'Dites-nous ce qui bloque. On vous répond avec une première lecture, pas un catalogue.',
};

export const contactForm = {
	label: 'Le formulaire',
	hint: 'Quatre champs, pas un dossier.',
	fields: {
		name: 'Nom',
		email: 'Email',
		type: 'Type de projet',
		message: 'Votre projet',
	},
	placeholders: {
		name: 'Camille Martin',
		email: 'camille@exemple.fr',
		message: 'Ce qui bloque, ce que vous voulez changer, l’échéance. Pas besoin d’être technique.',
	},
	types: [
		{ value: '', label: 'Choisir…' },
		{ value: 'Site vitrine', label: 'Un site vitrine' },
		{ value: 'Application web', label: 'Une application web' },
		{ value: 'Refonte de site', label: 'Une refonte de site' },
		{ value: 'Visibilité & SEO', label: 'Visibilité & SEO' },
		{ value: 'IA & automatisation', label: 'IA & automatisation' },
		{ value: 'Autre', label: 'Autre chose' },
	],
	consent: 'J’accepte que ces informations servent uniquement à me répondre. Aucun partage, aucune newsletter.',
	sendLabel: 'Envoyer ma demande',
	note: 'Réponse sous 48 h ouvrées. Vos données ne sont ni partagées ni revendues.',
	fallback: 'Ou écrivez-nous directement :',
};

/* Mots-clés (sans accents, en minuscules) pour déduire le type de projet
   depuis le brief du hero. L'ordre compte : du plus précis au plus générique. */
export const projectTypeHints = [
	{
		value: 'Refonte de site',
		keywords: ['refonte', 'refondre', 'refaire', 'moderniser', 'relook'],
	},
	{
		value: 'Visibilité & SEO',
		keywords: ['visibilite', 'seo', 'referencement', 'audit', 'google', 'trouv'],
	},
	{
		value: 'Application web',
		keywords: ['application', 'app', 'espace client', 'plateforme', 'outil'],
	},
	{
		value: 'IA & automatisation',
		keywords: ['ia', 'intelligence artificielle', 'automatis', 'chatbot'],
	},
	{
		value: 'Site vitrine',
		keywords: ['site', 'vitrine', 'landing'],
	},
] as const;

export const thanks = {
	label: 'Message envoyé',
	title: 'Bien reçu.',
	body: 'Merci. On lit votre demande et on vous répond sous 48 h ouvrées, à l’adresse indiquée.',
	back: 'Revenir à l’accueil',
};
