<script lang="ts">
	/*
	 * El canvas de Svelte Flow en sí. Vive aparte de `CanvasFlujo` para cargarse con
	 * `import()` dinámico: así @xyflow/svelte sale del bundle inicial de la página.
	 */
	import {
		SvelteFlow,
		SvelteFlowProvider,
		Background,
		BackgroundVariant,
		Controls
	} from '@xyflow/svelte';
	import '@xyflow/svelte/dist/style.css';
	import NodoN8n from './NodoN8n.svelte';
	import type { mapearFlujo } from '$lib/n8n/mapearFlujo';

	interface Props {
		datos: ReturnType<typeof mapearFlujo>;
		interactivo: boolean;
	}

	let { datos, interactivo }: Props = $props();

	const nodeTypes = { n8n: NodoN8n };
</script>

<div class="canvas-n8n h-full w-full bg-elevado" class:pointer-events-none={!interactivo}>
	<SvelteFlowProvider>
		<SvelteFlow
			nodes={datos.nodes}
			edges={datos.edges}
			{nodeTypes}
			fitView
			fitViewOptions={{ padding: 0.12 }}
			colorMode="dark"
			nodesDraggable={false}
			nodesConnectable={false}
			elementsSelectable={false}
			panOnScroll={interactivo}
			panOnDrag={interactivo}
			zoomOnScroll={interactivo}
			zoomOnPinch={interactivo}
			zoomOnDoubleClick={interactivo}
			preventScrolling={false}
			minZoom={0.15}
		>
			<Background
				variant={BackgroundVariant.Dots}
				gap={22}
				patternColor="var(--color-borde-fuerte)"
			/>
			{#if interactivo}
				<Controls showLock={false} />
			{/if}
		</SvelteFlow>
	</SvelteFlowProvider>
</div>

<style>
	.canvas-n8n :global(.svelte-flow) {
		background-color: var(--color-elevado);
	}

	.canvas-n8n :global(.arista-principal .svelte-flow__edge-path) {
		stroke: var(--color-acento-500);
		stroke-width: 1.5;
	}

	/* Las conexiones `ai_*` (modelo, tools, parser) son de configuración, no de datos:
	   se dibujan discontinuas y apagadas para que no compitan con la cadena principal. */
	.canvas-n8n :global(.arista-ia .svelte-flow__edge-path) {
		stroke: var(--color-borde-fuerte);
		stroke-width: 1.25;
		stroke-dasharray: 4 4;
	}

	.canvas-n8n :global(.svelte-flow__controls) {
		border-radius: 0.5rem;
		overflow: hidden;
		border: 1px solid var(--color-borde);
		box-shadow: none;
	}

	.canvas-n8n :global(.svelte-flow__controls-button) {
		background: var(--color-superficie);
		border-bottom: 1px solid var(--color-borde);
		fill: var(--color-tinta-suave);
	}

	.canvas-n8n :global(.svelte-flow__controls-button:hover) {
		background: var(--color-elevado);
	}

	.canvas-n8n :global(.svelte-flow__attribution) {
		background: transparent;
	}

	.canvas-n8n :global(.svelte-flow__attribution a) {
		color: var(--color-tinta-tenue);
	}
</style>
