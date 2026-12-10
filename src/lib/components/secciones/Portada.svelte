<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { PERFIL } from '$lib/data/perfil';
	import { FLUJOS } from '$lib/data/flujos';
	import { EXPERIENCIA } from '$lib/data/experiencia';
	import Boton from '$lib/components/ui/Boton.svelte';
	import Icono from '$lib/components/ui/Icono.svelte';
	import Contador from '$lib/components/ui/Contador.svelte';
	import DiagramaPortada from './DiagramaPortada.svelte';

	const ROTATIVAS = [
		'apps full-stack',
		'asistentes con RAG',
		'flujos con n8n',
		'infraestructura propia'
	];
	let indice = $state(0);

	$effect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const id = setInterval(() => (indice = (indice + 1) % ROTATIVAS.length), 2600);
		return () => clearInterval(id);
	});

	const PROYECTOS_EMPLEO = EXPERIENCIA.flatMap((p) => p.proyectos);
	// La cifra porcentual con más peso sale de la propia data (hoy, el recall del RAG).
	const recall = PROYECTOS_EMPLEO.find((p) => p.metrica?.valor.includes('%'))?.metrica;

	const CIFRAS = [
		...(recall
			? [{ valor: parseInt(recall.valor, 10), sufijo: '%', etiqueta: 'recall del asistente IA' }]
			: []),
		{ valor: PROYECTOS_EMPLEO.length, sufijo: '', etiqueta: 'sistemas construidos en Agripac' },
		{ valor: FLUJOS.length, sufijo: '', etiqueta: 'flujos de n8n en producción' }
	];
</script>

<section id="portada" class="relative flex min-h-svh items-center overflow-hidden pt-28 pb-16">
	<!-- Horizonte: arco de luz al pie de la portada, como el borde de un planeta. Estático. -->
	<div aria-hidden="true" class="horizonte pointer-events-none absolute inset-x-0 bottom-0"></div>

	<div
		class="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.08fr_1fr] lg:gap-10"
	>
		<div>
			<p
				class="entrar inline-flex items-center gap-2.5 rounded-full border border-borde bg-superficie/80 py-1.5 pr-4 pl-2 text-[13px] text-tinta-suave"
				style="--d: 0ms"
			>
				<span class="relative flex size-2">
					<span class="latido relative size-2 rounded-full bg-acento-400"></span>
				</span>
				Abierto a nuevas oportunidades
			</p>

			<h1
				class="mt-7 text-[clamp(3.2rem,9vw,6.4rem)] leading-[0.92] font-semibold tracking-[-0.055em]"
			>
				<span class="entrar tinta-degradada block pb-1" style="--d: 120ms">John</span>
				<span class="entrar block pb-3" style="--d: 220ms">
					<span class="tinta-degradada">Mendoza</span><span class="text-acento-400">.</span>
				</span>
			</h1>

			<p
				class="entrar mt-6 max-w-xl text-xl leading-snug tracking-tight text-tinta-suave sm:text-2xl"
				style="--d: 360ms"
			>
				Desarrollo
				<span class="relative inline-grid align-baseline">
					{#key indice}
						<span
							class="serif-acento texto-degradado col-start-1 row-start-1 pr-1 text-[1.15em] whitespace-nowrap"
							in:fly={{ y: 18, duration: 600, easing: cubicOut, opacity: 0 }}
							out:fly={{ y: -18, duration: 400, easing: cubicOut, opacity: 0 }}
						>
							{ROTATIVAS[indice]}
						</span>
					{/key}
				</span>
				<br class="hidden sm:block" />
				y orquesto procesos que corren solos.
			</p>

			<div class="entrar mt-10 flex flex-wrap items-center gap-3" style="--d: 480ms">
				<Boton href="#automatizaciones" variante="solido" icono="flecha">Ver automatizaciones</Boton
				>
				<Boton href="#contacto" variante="contorno">Hablemos</Boton>
			</div>

			<dl
				class="entrar mt-14 grid max-w-lg grid-cols-3 divide-x divide-borde border-y border-borde"
				style="--d: 620ms"
			>
				{#each CIFRAS as cifra (cifra.etiqueta)}
					<div class="flex flex-col-reverse justify-end px-3 py-5 first:pl-0 sm:px-5">
						<dt
							class="mt-2 font-mono text-[10px] leading-snug tracking-[0.1em] text-tinta-tenue uppercase sm:text-[10.5px]"
						>
							{cifra.etiqueta}
						</dt>
						<dd class="text-3xl font-semibold tracking-[-0.04em] text-tinta sm:text-4xl">
							<Contador valor={cifra.valor} sufijo={cifra.sufijo} />
						</dd>
					</div>
				{/each}
			</dl>
		</div>

		<div class="entrar relative" style="--d: 300ms">
			<DiagramaPortada />
			<p
				class="mt-5 flex items-center justify-center gap-2 font-mono text-xs text-tinta-tenue lg:justify-end"
			>
				<Icono nombre="ubicacion" class="size-3.5" />
				{PERFIL.ubicacion}
			</p>
		</div>
	</div>

	<!-- Indicador de scroll -->
	<a
		href="#perfil"
		aria-label="Bajar al perfil"
		class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
	>
		<span class="flex h-10 w-6 justify-center rounded-full border border-borde-fuerte pt-2">
			<span class="rueda h-2 w-0.5 rounded-full bg-tinta-suave"></span>
		</span>
	</a>
</section>

<style>
	/*
	 * Horizonte: el borde de un planeta que cruza la pantalla de lado a lado y sigue
	 * fuera de ella (más ancho que el viewport, sin máscaras que lo corten). Su relleno
	 * oscuro se disuelve hacia abajo antes del final de la sección, así que no deja un
	 * corte contra la siguiente. Todo estático.
	 */
	.horizonte {
		height: 22%;
	}

	.horizonte::before {
		content: '';
		position: absolute;
		top: 40%;
		left: -35%;
		right: -35%;
		height: 400%;
		border-radius: 50%;
		border-top: 1px solid color-mix(in oklab, var(--color-acento-300) 55%, transparent);
		background:
			radial-gradient(
				ellipse 30% 5% at 50% 0%,
				color-mix(in oklab, var(--color-acento-300) 28%, transparent),
				transparent 100%
			),
			linear-gradient(
				180deg,
				color-mix(in oklab, var(--color-fondo) 26%, transparent),
				transparent 9%
			);
	}

	/* Resplandor que nace en el arco y se disuelve en todas direcciones: ocupa toda la
	   caja y llega a transparente antes de cualquier borde, así no deja cortes rectos. */
	.horizonte::after {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(
			ellipse 52% 58% at 50% 42%,
			color-mix(in oklab, var(--color-acento-400) 10%, transparent),
			transparent 70%
		);
	}

	.rueda {
		animation: rueda 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
	}

	@keyframes rueda {
		0% {
			transform: translateY(0);
			opacity: 1;
		}
		70% {
			transform: translateY(12px);
			opacity: 0;
		}
		100% {
			transform: translateY(0);
			opacity: 0;
		}
	}
</style>
