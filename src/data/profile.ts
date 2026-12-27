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
	bio: "Software engineer and systems architect. I build compilers, backends and private-by-design apps.",
	social: [
		{ label: "GitHub", href: "https://github.com/nynrathod" },
		{ label: "LinkedIn", href: "https://linkedin.com/in/nynrathod" },
	],
	about: "I work independently, mostly on things close to the system: a programming language, the platform around it, and zero-knowledge tools. I like software that is small, fast and clear about what it does.",

	projects: [
		{
			name: "Uoozer Vault",
			description:
				"Zero-knowledge file and notes storage with end-to-end encryption.",
			links: [
				{
					label: "Live",
					href: "https://drive.uoozer.com",
					ariaLabel: "Uoozer Drive",
				},
				{
					label: "GitHub",
					href: "https://github.com/nynrathod/uoozer-vault-workspace",
					ariaLabel: "Uoozer on GitHub",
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
						"Private, encrypted file storage with resumable uploads.",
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
					description: "A simple, private note-taking app.",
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
			description: "Write a spec → production backend.",
			links: [
				{
					label: "Live",
					href: "https://www.doocloud.dev/",
					ariaLabel: "DooCloud website",
				},
			],
			icon: {
				src: "doocloud-logo.png",
				alt: "Doocloud icon",
			},
		},
		{
			name: "Inference Guard",
			description: "Multi-tenant gateway for LLM inference.",
			links: [
				{
					label: "Live",
					href: "https://ai-infra-inference-guard-ui.vercel.app/",
					ariaLabel: "Inference Guard on GitHub",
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
				"A compiled programming language written in Rust on LLVM.",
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
			description: "An AI agent for Doo, running on Cloudflare's edge.",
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
			description: "Distributed email delivery with NestJS and RabbitMQ.",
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
			description: "Product import pipeline in Go and Kafka.",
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
			description: "CLI to scaffold React and Vite projects.",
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
