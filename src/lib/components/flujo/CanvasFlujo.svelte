<script lang="ts" module>
	/** Un solo `import()` compartido por todos los canvases de la página. */
	let lienzo: Promise<typeof import('./LienzoN8n.svelte')> | null = null;
	const cargarLienzo = () => (lienzo ??= import('./LienzoN8n.svelte'));
</script>

<script lang="ts">
	import type { Component } from 'svelte';
	import { browser } from '$app/environment';
	import Marcador from '$lib/components/ui/Marcador.svelte';
	import { mapearFlujo, type ExportN8n } from '$lib/n8n/mapearFlujo';

	interface Props {
		flujoJson: string;
		titulo: string;
		/** false = miniatura de tarjeta: sin controles ni pan/zoom, solo vista fija. */
		interactivo?: boolean;
	}

	let { flujoJson, titulo, interactivo = true }: Props = $props();

	let estado = $state<'cargando' | 'error' | 'listo'>('cargando');
	let datos = $state.raw<ReturnType<typeof mapearFlujo> | null>(null);
	let nodo = $state<HTMLDivElement | null>(null);
	let Lienzo = $state.raw<Component<{
		datos: ReturnType<typeof mapearFlujo>;
		interactivo: boolean;
	}> | null>(null);
	/**
	 * Las miniaturas solo se montan cerca del viewport: seis Svelte Flow montados al
	 * cargar la página competían con la portada. El visor (interactivo) carga al abrirse.
	 */
	let cerca = $state(false);

	$effect(() => {
		if (!nodo) return;
		if (interactivo || typeof IntersectionObserver === 'undefined') {
			cerca = true;
			return;
		}
		const observador = new IntersectionObserver(
			([e]) => {
				if (!e.isIntersecting) return;
				cerca = true;
				observador.disconnect();
			},
			{ rootMargin: '300px 0px' }
		);
		observador.observe(nodo);
		return () => observador.disconnect();
	});

	$effect(() => {
		if (!browser || !cerca) return;

		estado = 'cargando';
		datos = null;
		const controlador = new AbortController();

		Promise.all([
			fetch(flujoJson, { signal: controlador.signal }).then((r) => {
				if (!r.ok) throw new Error(`HTTP ${r.status}`);
				return r.json() as Promise<ExportN8n>;
			}),
			cargarLienzo()
		])
			.then(([exportado, modulo]) => {
				if (!Array.isArray(exportado?.nodes)) throw new Error('JSON sin `nodes`');
				datos = mapearFlujo(exportado);
				Lienzo = modulo.default;
				estado = 'listo';
			})
			.catch((err: unknown) => {
				if ((err as { name?: string }).name === 'AbortError') return;
				console.error('No se pudo cargar el flujo', flujoJson, err);
				estado = 'error';
			});

		return () => controlador.abort();
	});
</script>

<div bind:this={nodo} class="h-full w-full">
	{#if estado === 'listo' && datos && Lienzo}
		<Lienzo {datos} {interactivo} />
	{:else if estado === 'error'}
		<Marcador {titulo} class="h-full" />
	{:else}
		<div class="flex h-full items-center justify-center bg-elevado">
			<p class="font-mono text-xs tracking-wide text-tinta-tenue uppercase">Cargando canvas…</p>
		</div>
	{/if}
</div>
