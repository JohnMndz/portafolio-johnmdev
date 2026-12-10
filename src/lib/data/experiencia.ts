import type { Educacion, Puesto } from '$lib/tipos';

export const EXPERIENCIA: Puesto[] = [
	{
		empresa: 'Agripac',
		cargo: 'Desarrollador de Software Jr.',
		periodo: '2025 — Presente',
		descripcion:
			'Desarrollo full-stack con PHP/Symfony y frontend sobre los servicios corporativos en Java y SAP. Diseñé la arquitectura de la plataforma compartida de las apps internas y llevo la IA aplicada a productos del negocio.',
		proyectos: [
			{
				nombre: 'Asistente IA con RAG Híbrido',
				gancho: 'Respuestas citadas desde la documentación oficial, con costos bajo control.',
				descripcion:
					'Agente con tool use que responde consultas de productos con búsqueda híbrida (pgvector + texto completo, fusión RRF y reranker) sobre embeddings autohospedados. Ingesta idempotente con extracción estructurada por LLM y Batch API, streaming SSE, prompt caching, presupuesto diario y evaluación automática de recuperación.',
				tecnologias: [
					'Claude API',
					'TypeScript',
					'Node.js',
					'PostgreSQL',
					'pgvector',
					'Hugging Face TEI',
					'Docker'
				],
				metrica: { valor: '95%', etiqueta: 'recall@5 en evaluación automática' }
			},
			{
				nombre: 'Plataforma de Gestión de Gastos Corporativos',
				gancho: 'Reemplazo a medida de SAP Concur, de la foto del recibo al reembolso en SAP.',
				descripcion:
					'Co-desarrollo y liderazgo técnico de un backoffice PWA para registrar, aprobar y liquidar gastos: OCR de comprobantes en el navegador, flujos de aprobación, reportes configurables como datos, notificaciones push y permisos RBAC granulares. Su arquitectura se extrajo a un bundle Symfony y una plantilla reutilizados por el resto de apps internas.',
				tecnologias: ['Symfony', 'PHP', 'Twig', 'Hotwire Turbo', 'JavaScript', 'PWA', 'REST APIs'],
				metrica: { valor: '24+', etiqueta: 'versiones publicadas en 2026' }
			},
			{
				nombre: 'App de Fidelización para Clientes del Agro',
				gancho: 'Puntos, canjes y un asistente experto en productos, en una sola app móvil.',
				descripcion:
					'Prototipo móvil multiplataforma del programa de lealtad: puntos por compra, gift cards, catálogo, mapa de agencias y plan de cultivo, con i18n y temas. Evolucionó en cuatro iteraciones de Flutter a SvelteKit + Capacitor e integra el asistente IA con RAG.',
				tecnologias: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Tailwind', 'Capacitor', 'MapLibre']
			},
			{
				nombre: 'Automatización de ASN en Portal de Proveedores',
				gancho:
					'Cientos de filas que se escribían a mano, rellenadas en segundos desde el Excel de planta.',
				descripcion:
					'Ingeniería inversa de la API del portal de un cliente que demostró que el proceso podía ser 100 % desatendido. Por decisión de negocio se entregó como extensión Manifest V3 asistida: cruza el Excel de despacho con la orden, rellena la grilla de pallets y protege al operador validando el portal antes de actuar, sin confirmar nunca operaciones irreversibles.',
				tecnologias: ['JavaScript', 'Chrome Extensions (MV3)', 'SheetJS', 'REST APIs', 'AngularJS']
			}
		]
	}
];

export const EDUCACION: Educacion = {
	titulo: 'Ingeniería de Software',
	institucion: 'Universidad Tecnológica ECOTEC',
	detalle: 'Últimos semestres'
};
