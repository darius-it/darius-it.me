export interface Project {
	title: string;
	description: string;
	year?: string;
	stack: string;
	href?: string;
	/** Shown when the code or app is not public. */
	note?: string;
	/** Image in public/ that follows the cursor over the row, for things with nothing to open. */
	preview?: string;
}

export interface FeaturedProject extends Project {
	/** Path in public/. */
	image: string;
	/** Short label pinned to a corner of the picture. */
	badge?: string;
	/** Set to show the whole picture uncropped, filling any gap with this colour. */
	backdrop?: string;
	/** Line under the picture on the project page. */
	caption?: string;
	/** Scale up to cut off the decorative backdrop around a browser mockup. */
	zoom?: number;
}

const repo = (name: string) => `https://github.com/darius-it/${name}`;

export const featured: FeaturedProject[] = [
	{
		title: 'slopement',
		description: 'A Matrix client in progress. My playground for feature ideas and UX testing',
		year: '2026',
		stack: 'Go, MyGo',
		href: '/projects/slopement',
		image: '/slopement_preview.png',
	},
	{
		title: 'ExcaliTap',
		description: 'Photograph sketched app screens, link them with hotspots and test them on real people',
		year: '2026',
		stack: 'TypeScript',
		href: '/projects/excalitap',
		note: 'code not public',
		image: '/excalitap_preview.png',
		// a wide editor view: show all of it, on a backdrop matching its canvas
		backdrop: '#100f14',
		caption: 'From the design mockup, which the final app follows closely',
	},
	{
		title: 'Doors95',
		description: 'A retro Windows 95 desktop that teaches you to spot scams and phishing',
		year: '2025',
		stack: 'Nuxt, Vue, Tailwind',
		href: '/projects/doors95',
		image: '/doors_preview.png',
		badge: 'Hackathon winner (#2)',
		zoom: 1.37,
	},
	{
		title: 'FS[i] Web',
		description: 'Website, server and advent calendar for the computer science student council',
		year: '2025',
		stack: 'Astro, Next.js, Payload',
		href: '/projects/fsi-services',
		image: '/fsi_website_preview.png',
		zoom: 1.37,
	},
];

export const others: Project[] = [
	{ title: 'Discord GIF exporter', description: 'Save your favourited Discord GIFs', year: '2026', stack: 'Userscript', href: repo('discord-gif-exporter') },
	{ title: 'Moodle sidebar', description: 'Rename and reorder Moodle 4 courses', year: '2026', stack: 'Userscript', href: repo('tampermonkey-scripts') },
	{ title: 'LilyGo EEZ starter', description: 'T-Display-S3 AMOLED starter template', year: '2025', stack: 'C, LVGL', href: repo('lilygo-t-display-s3-amoled-eez-studio-starter') },
	{ title: 'Plannly', description: 'Planner app, built as a school project', year: '2023', stack: 'Java, Vaadin', href: '/projects/plannly' },
	{ title: 'Social app', description: 'Clickable prototype for applying usability principles', stack: 'Figma prototype', note: 'not public', preview: '/social_app_proto.png' },
	{ title: 'inFlow focus timer', description: 'A Flowmodoro timer, previously on the Apple App Store', stack: 'Expo, React Native', note: 'no longer listed', preview: '/flowmodoro_app_screenshots.png' },
];

/** Earlier work, by year. */
export const older: { years: string; items: string[] }[] = [
	{
		years: '2024',
		items: ['A minimal dark mode focus timer', 'A custom browser start page'],
	},
	{
		years: '2023',
		items: [
			'A cross-platform desktop board for organising tasks',
			'An all-in-one web app with a focus timer, task board and cloud save',
			'A bot that collects shared songs into a playlist',
		],
	},
	{
		years: '2022',
		items: [
			'A collectible creature game, built with two others for a hackathon',
			'A browser tool for performing music with a grid controller (open-source contributions)',
			'A website for an open-source operating system project',
			'An anime browser with an endless carousel',
			'Chat bots for a few communities',
		],
	},
	{
		years: '2020',
		items: ['A project file converter for music production software'],
	},
];
