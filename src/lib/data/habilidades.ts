import type { GrupoHabilidades } from '$lib/tipos';

export const HABILIDADES: GrupoHabilidades[] = [
	{
		titulo: 'Backend',
		items: ['PHP', 'Symfony', 'Twig', 'Node.js', 'TypeScript', 'Python', 'FastAPI', 'REST APIs']
	},
	{
		titulo: 'Frontend y móvil',
		items: [
			'SvelteKit',
			'JavaScript',
			'Tailwind',
			'Hotwire Turbo',
			'PWA',
			'Capacitor',
			'Extensiones Chrome'
		]
	},
	{
		titulo: 'IA y automatización',
		items: [
			'Claude API',
			'Gemini',
			'LangChain',
			'PostgreSQL',
			'n8n',
			'Evolution API',
			'Webhooks',
			'Gotenberg'
		]
	},
	{
		titulo: 'DevOps',
		items: [
			'Docker',
			'Dokploy',
			'Cloudflare Tunnel',
			'Traefik',
			'GitHub Actions',
			'Git',
			'VPS Linux'
		]
	}
];
