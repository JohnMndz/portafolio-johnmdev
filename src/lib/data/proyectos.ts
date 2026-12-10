import type { ProyectoPersonal } from '$lib/tipos';

export const PROYECTOS: ProyectoPersonal[] = [
	{
		nombre: 'Portal de Proveedores Multi-rol',
		tipo: 'Proyecto personal · Frontend',
		gancho: 'Tres roles, cinco vistas y una sola definición de columnas.',
		descripcion:
			'Frontend de un portal de documentos electrónicos (facturas, anticipos, pagos, órdenes de compra y documentos tributarios) para Tesorería, usuarios internos y proveedores. Los tres roles consultan los mismos datos con columnas casi iguales; en lugar de mantener quince vistas por separado, la interfaz se arma desde una definición única.',
		aportes: [
			'Columnas declaradas una sola vez como datos: cada rol elige cuáles ve y eso alimenta tabla, detalle, orden y exportación.',
			'Filtros, orden y paginación en la URL: se comparten, sobreviven a recargas y funcionan sin JavaScript.',
			'Exportación CSV pensada para abrirse bien en Excel en Ecuador.',
			'Interfaz lista para cambiar de marca por cliente.'
		],
		tecnologias: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Tailwind']
	}
];
