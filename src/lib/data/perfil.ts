import type { Perfil } from '$lib/tipos';

export const PERFIL: Perfil = {
	nombre: 'John Mendoza',
	rol: 'Desarrollador de Software.',
	titular: 'Full-stack web, IA aplicada y automatización.',
	resumen: [
		'Estudiante de último semestre de Ingeniería de Software que construye software corporativo en producción: backoffices en Symfony, apps en SvelteKit y asistentes de IA con RAG que responden citando sus fuentes.',
		'Soy pragmático: diseño primero los límites y los datos, mido lo que entrego (recall, costos, versiones) y me apoyo en IA supervisada para acelerar sin descuidar la calidad.',
		'Fuera del trabajo orquesto flujos de n8n con IA y aprobación humana, y administro mi propio VPS con arquitectura Zero Trust donde corren mis automatizaciones y apps.'
	],
	ubicacion: 'Guayaquil, Ecuador',
	correo: 'jmendoza.jjmj@gmail.com',
	hechos: [
		{ etiqueta: 'Ubicación', valor: 'Guayaquil, Ecuador' },
		{ etiqueta: 'Enfoque', valor: 'Full-stack web e IA aplicada' },
		{ etiqueta: 'Stack diario', valor: 'SvelteKit · Symfony · n8n · Claude API' },
		{ etiqueta: 'Infraestructura', valor: 'VPS Zero Trust con Dokploy' }
	]
};
