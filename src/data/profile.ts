/**
 * All page content lives here — edit this file to update the site.
 *
 * Every project field is optional except `name`, so entries can be as sparse
 * or as rich as needed: components render whatever is present and simply skip
 * whatever is omitted. Nothing breaks when a field is missing.
 */

export interface ExternalLinkItem {
	/** Visible text, e.g. "GitHub", "Live", "npm". */
	label: string;
	/** Destination URL ("#" for not-yet-published links). */
	href: string;
	/** Optional accessible name; falls back to the visible label. */
	ariaLabel?: string;
}

/**
 * Optional small rounded icon/logo shown beside a project title.
 * Only rendered when provided — the default data ships without icons
 * to stay pixel-perfect with the source design.
 */
export interface ProjectIcon {
	/** Path to an image inside `public/`, e.g. "/icons/doo.png". */
	src: string;
	/** Optional alt text; falls back to "<name> icon". */
	alt?: string;
}

export interface SubProject {
	name: string;
	description?: string;
	links?: ExternalLinkItem[];
	icon?: ProjectIcon;
}

export interface Project {
	name: string;
	description?: string;
	links?: ExternalLinkItem[];
	icon?: ProjectIcon;
	subprojects?: SubProject[];
}

export interface MoreItem {
	name: string;
	description?: string;
	links?: ExternalLinkItem[];
	icon?: ProjectIcon;
}

export interface Profile {
	name: string;
	bio: string;
	/** Header nav links (rendered without the ↗ arrow). */
	social?: ExternalLinkItem[];
	about: string;
	projects?: Project[];
	more?: MoreItem[];
}

export const profile: Profile = {
	name: "Nayan Rathod",
	bio: "Independent software engineer. I enjoy building things from the ground up, from programming languages and backend systems to tools and apps",
	social: [
		{ label: "GitHub", href: "https://github.com/nynrathod" },
		{ label: "LinkedIn", href: "https://linkedin.com/in/nynrathod" },
	],
	about: `I'm curious about how things work, and I enjoy understanding problems deeply before trying to solve them. Most of my time goes into building software: programming languages, backend systems, developer tools, and private-by-design apps.

I like simple solutions, clear thinking, and having ownership of what I build. I prefer doing a few things well over constantly chasing the next thing. Good software doesn't need unnecessary complexity, and good work doesn't need a culture of constant urgency.

I believe work is an important part of life, but it shouldn't be all of life. I'd rather stay curious, build useful things, keep learning, and have the freedom to enjoy the process along the way.`,

	projects: [
		{
			name: "Uoozer Vault",
			description:
				"A private cloud drive for files and notes. Your content is encrypted in your browser before upload, so the server cannot read it. You can organize files, preview documents, write notes, and share files.",
			links: [
				{
					label: "Live",
					href: "https://drive.uoozer.com",
					ariaLabel: "Uoozer Drive",
				},
				{
					label: "GitHub",
					href: "https://github.com/nynrathod/uoozer-vault-workspace",
					ariaLabel: "Uoozer project on GitHub",
				},
				{
					label: "Backend",
					href: "https://github.com/nynrathod/uoozer-vault-backend",
					ariaLabel: "Uoozer backend on GitHub",
				},
			],
			icon: {
				src: "uoozer-logo.svg",
				alt: "Uoozer Vault icon",
			},
			subprojects: [
				{
					name: "Files",
					description:
						"Store, organize, preview, and share files. Files are encrypted in your browser before they are uploaded.",
					links: [
						{
							label: "Live",
							href: "https://drive.uoozer.com/files",
							ariaLabel: "Uoozer Files",
						},
						{
							label: "GitHub",
							href: "https://github.com/nynrathod/uoozer-vault-frontend",
							ariaLabel: "Uoozer frontend on GitHub",
						},
					],
				},
				{
					name: "Notes",
					description:
						"A clean, minimal editor for writing and syncing notes. Notes are encrypted on your device before they reach the server.",
					links: [
						{
							label: "Live",
							href: "https://drive.uoozer.com/notes",
							ariaLabel: "Uoozer Notes",
						},
						{
							label: "GitHub",
							href: "https://github.com/nynrathod/uoozer-vault-frontend",
							ariaLabel: "Uoozer frontend on GitHub",
						},
					],
				},
			],
		},
		{
			name: "DooCloud",
			description:
				"Turn a data model into a working backend. DooCloud generates APIs and authentication, previews database changes for approval, and deploys the code to your own repository.",
			links: [
				{
					label: "Live",
					href: "https://www.doocloud.dev/",
					ariaLabel: "DooCloud website",
				},
			],
			icon: {
				src: "doocloud-logo.png",
				alt: "DooCloud icon",
			},
		},
		{
			name: "Inference Guard",
			description:
				"A gateway between applications and AI models. It manages access and usage by customer, controls traffic when models are busy, and tracks requests and token usage.",
			links: [
				{
					label: "Live",
					href: "https://ai-infra-inference-guard-ui.vercel.app/",
					ariaLabel: "Inference Guard live demo",
				},
				{
					label: "GitHub",
					href: "https://github.com/nynrathod/ai-infra-inference-guard",
					ariaLabel: "Inference Guard on GitHub",
				},
			],
		},
		{
			name: "DooLang",
			description:
				"A compiled programming language for building backend APIs with less boilerplate. It includes data validation, authentication, and standard API operations, then compiles to native code.",
			links: [
				{
					label: "GitHub",
					href: "https://github.com/nynrathod/doolang/",
					ariaLabel: "DooLang on GitHub",
				},
			],
		},
		{
			name: "Doo Agent",
			description:
				"An AI assistant for the Doo programming language. Ask about its syntax and features; it searches the official documentation and answers with code examples.",
			links: [
				{
					label: "Live",
					href: "https://doo-agent.nynrathod.workers.dev/",
					ariaLabel: "Doo Agent live",
				},
				{
					label: "GitHub",
					href: "https://github.com/nynrathod/doo-agent",
					ariaLabel: "Doo Agent on GitHub",
				},
			],
		},
	],

	more: [
		{
			name: "MailStream",
			description:
				"A queue-based email delivery system built for reliable, high-volume sending. It processes emails in the background and handles retries, rate limits, and failed deliveries.",
			links: [
				{
					label: "GitHub",
					href: "https://github.com/nynrathod/mail-flow",
					ariaLabel: "MailStream on GitHub",
				},
			],
		},
		{
			name: "CatalogStream",
			description:
				"A product catalogue import pipeline built with Go and Kafka.",
			links: [
				{
					label: "GitHub",
					href: "#",
					ariaLabel: "CatalogStream on GitHub",
				},
			],
		},
		{
			name: "React Quick Starter",
			description:
				"A command-line tool that sets up a React app with Vite. Choose TypeScript and Tailwind CSS during setup, and start with a ready-to-run project.",
			links: [
				{
					label: "GitHub",
					href: "https://github.com/nynrathod/react-quick-starter",
					ariaLabel: "React Quick Starter on GitHub",
				},
				{
					label: "npm",
					href: "https://www.npmjs.com/package/@nynrathod/react-quick-starter",
					ariaLabel: "React Quick Starter on npm",
				},
			],
		},
	],
};
