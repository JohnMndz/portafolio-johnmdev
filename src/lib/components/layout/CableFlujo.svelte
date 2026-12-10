<script lang="ts">
	/*
	 * El flujo de la portada sigue por toda la página: un cable baja desde arriba hasta el
	 * puerto de entrada del diagrama, sale por su puerto derecho, cruza bajo la portada
	 * hasta el margen izquierdo y baja conectando el rótulo de cada sección
	 * (`[data-nodo]`) hasta la tarjeta de contacto. Los pulsos lo recorren con SMIL, sin
	 * JavaScript por fotograma.
	 *
	 * Se mide con `offsetLeft/Top` y no con `getBoundingClientRect`: así no influyen los
	 * `transform` de los revelados, la entrada de la portada ni la inclinación del diagrama.
	 */
	interface Props {
		contenedor: HTMLElement | undefined;
	}

	let { contenedor }: Props = $props();

	interface Punto {
		x: number;
		y: number;
	}

	interface Trazado {
		ancho: number;
		alto: number;
		/** Cable que baja a la entrada del diagrama (solo escritorio). */
		entrada: string;
		/** Columna vertebral: de la salida del diagrama hasta el último nodo. */
		columna: string;
		/** Camino de los pulsos: como `columna`, pero continuo bajo los túneles. */
		recorrido: string;
		/** Pares de portales de los túneles en escritorio. */
		portales: Portal[];
		largo: number;
		ramas: { d: string; union: Punto; destino: Punto }[];
	}

	interface Portal {
		arriba: Punto;
		abajo: Punto;
		/** Largo recorrido por el pulso cuando salta de `arriba` a `abajo`. */
		en: number;
	}

	let trazado = $state<Trazado | null>(null);

	/** Largo de una curva `Q` de esquina (control en la esquina) por unidad de radio. */
	const CURVA = 1.6232;

	/** Proporción vertical de los puertos dentro del lienzo del diagrama (viewBox 520×380). */
	const PUERTO_Y = 158 / 380;

	function absoluto(nodo: HTMLElement): Punto {
		let x = 0;
		let y = 0;
		let n: HTMLElement | null = nodo;
		while (n) {
			x += n.offsetLeft;
			y += n.offsetTop;
			n = n.offsetParent as HTMLElement | null;
		}
		return { x, y };
	}

	$effect(() => {
		if (!contenedor) return;
		const raiz: HTMLElement = contenedor;

		function medir() {
			const lienzo = raiz.querySelector<HTMLElement>('[data-lienzo]');
			const portada = raiz.querySelector<HTMLElement>('#portada');
			const nodos = [...raiz.querySelectorAll<HTMLElement>('[data-nodo]')];
			if (!lienzo || !portada || nodos.length === 0) {
				trazado = null;
				return;
			}

			const origen = absoluto(raiz);
			const rel = (n: HTMLElement) => {
				const p = absoluto(n);
				return { x: p.x - origen.x, y: p.y - origen.y };
			};

			const ancho = raiz.offsetWidth;
			const alto = raiz.offsetHeight;
			const escritorio = ancho >= 1024;
			const r = escritorio ? 24 : 14;

			const l = rel(lienzo);
			const yPuerto = l.y + lienzo.offsetHeight * PUERTO_Y;
			const entrada = { x: l.x, y: yPuerto };
			const salida = { x: l.x + lienzo.offsetWidth, y: yPuerto };

			const destinos = nodos.map((n) => {
				const p = rel(n);
				// La tarjeta de contacto se conecta a la altura de su rótulo; los rótulos, al centro.
				const y = n.dataset.nodo === 'final' ? p.y + 72 : p.y + n.offsetHeight / 2;
				return { x: p.x, y };
			});

			const xIzq = Math.min(...destinos.map((d) => d.x)) - (escritorio ? 32 : 12);
			const xDer = salida.x + Math.min(36, Math.max((ancho - salida.x) / 2, 8));
			const yCruce = rel(portada).y + portada.offsetHeight + (escritorio ? 48 : 32);
			const yFin = destinos[destinos.length - 1].y;

			let columna =
				`M${salida.x} ${salida.y} H${xDer - r} Q${xDer} ${salida.y} ${xDer} ${salida.y + r}` +
				` V${yCruce - r} Q${xDer} ${yCruce} ${xDer - r} ${yCruce}` +
				` H${xIzq + r} Q${xIzq} ${yCruce} ${xIzq} ${yCruce + r}`;
			let largo = xDer - salida.x + (yCruce - salida.y) + (xDer - xIzq) + (yFin - yCruce) - r * 2;
			// Largo exacto recorrido hasta el punto actual (para sincronizar los destellos de
			// los portales con el pulso): rectas más tres curvas de esquina.
			let acumulado =
				xDer - r - salida.x + (yCruce - salida.y - 2 * r) + (xDer - xIzq - 2 * r) + 3 * CURVA * r;
			let yActual = yCruce + r;

			// Túneles: bandas a sangre (las marquesinas) que el cable no atraviesa.
			// - Escritorio: dos portales, uno antes y otro después de la banda. El trazo se
			//   corta entre ellos con un `M`, y como un `moveto` no suma largo al recorrido de
			//   `animateMotion`, el pulso se teletransporta de un portal al otro.
			// - Móvil: el margen es estrecho, así que se curva fuera del borde izquierdo y
			//   reaparece tras la banda; el pulso hace el mismo recorrido.
			const xFuera = -40;
			const HOLGURA = 30;
			const tuneles = [...raiz.querySelectorAll<HTMLElement>('[data-tunel]')]
				.map((t) => {
					const a = rel(t).y;
					return { a, b: a + t.offsetHeight };
				})
				.filter((t) => t.a - 110 > yCruce + r && t.b + 110 < yFin)
				.sort((p, q) => p.a - q.a);
			let recorrido = columna;
			const portales: Portal[] = [];
			for (const { a, b } of tuneles) {
				if (escritorio) {
					columna += ` V${a - HOLGURA} M${xIzq} ${b + HOLGURA}`;
					recorrido += ` V${a - HOLGURA} M${xIzq} ${b + HOLGURA}`;
					acumulado += a - HOLGURA - yActual;
					yActual = b + HOLGURA;
					portales.push({
						arriba: { x: xIzq, y: a - HOLGURA },
						abajo: { x: xIzq, y: b + HOLGURA },
						en: acumulado
					});
				} else {
					const desvio =
						` V${a - 96} C${xIzq} ${a - 36} ${xFuera} ${a - 44} ${xFuera} ${a + 4}` +
						` V${b - 4} C${xFuera} ${b + 44} ${xIzq} ${b + 36} ${xIzq} ${b + 96}`;
					columna += desvio;
					recorrido += desvio;
					largo += 2 * (xIzq - xFuera);
				}
			}
			columna += ` V${yFin}`;
			recorrido += ` V${yFin}`;
			// En escritorio el largo es exacto (los saltos no suman); en móvil, aproximado.
			if (escritorio) largo = acumulado + (yFin - yActual);

			const xBajada = entrada.x - 22;
			const entradaD = escritorio
				? `M${xBajada} 0 V${entrada.y - 14} Q${xBajada} ${entrada.y} ${xBajada + 14} ${entrada.y} H${entrada.x}`
				: '';

			trazado = {
				ancho,
				alto,
				entrada: entradaD,
				columna,
				recorrido,
				portales,
				largo,
				ramas: destinos.map((d) => ({
					d: `M${xIzq} ${d.y} H${d.x}`,
					union: { x: xIzq, y: d.y },
					destino: d
				}))
			};
		}

		medir();
		const observador = new ResizeObserver(medir);
		observador.observe(raiz);
		document.fonts?.ready.then(medir);
		return () => observador.disconnect();
	});

	/** Unos 520 px por segundo, como un dato que viaja con calma. */
	const duracion = $derived(trazado ? Math.max(trazado.largo / 520, 6) : 0);
	const PULSOS = [0, 1, 2];
	/** Segundo en que arranca el pulso `n`: repartidos a lo largo del recorrido. */
	const inicio = (n: number) => 1.9 + (n * duracion) / PULSOS.length;
</script>

{#if trazado}
	<svg
		class="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
		viewBox="0 0 {trazado.ancho} {trazado.alto}"
		aria-hidden="true"
	>
		<defs>
			<linearGradient id="cf-entrada" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color="var(--color-acento-400)" stop-opacity="0" />
				<stop offset="1" stop-color="var(--color-acento-400)" stop-opacity="0.55" />
			</linearGradient>
			<radialGradient id="cf-destello">
				<stop offset="0" stop-color="var(--color-cian-400)" stop-opacity="0.9" />
				<stop offset="0.35" stop-color="var(--color-cian-400)" stop-opacity="0.35" />
				<stop offset="1" stop-color="var(--color-cian-400)" stop-opacity="0" />
			</radialGradient>
			<radialGradient id="cf-pulso">
				<stop offset="0" stop-color="#fff" />
				<stop offset="0.4" stop-color="var(--color-acento-300)" />
				<stop offset="1" stop-color="var(--color-acento-400)" stop-opacity="0" />
			</radialGradient>
		</defs>

		{#if trazado.entrada}
			<path d={trazado.entrada} fill="none" stroke="url(#cf-entrada)" stroke-width="1.25" />
			<circle r="6" fill="url(#cf-pulso)" class="pulso" opacity="0">
				<animateMotion
					path={trazado.entrada}
					dur="3.2s"
					repeatCount="indefinite"
					keyPoints="0;1;1"
					keyTimes="0;0.55;1"
					calcMode="spline"
					keySplines="0.5 0 0.3 1;0 0 1 1"
				/>
				<animate
					attributeName="opacity"
					values="0;1;1;0;0"
					keyTimes="0;0.12;0.5;0.56;1"
					dur="3.2s"
					repeatCount="indefinite"
				/>
			</circle>
		{/if}

		<!-- Halo ancho y tenue debajo del trazo: el cable se lee sin engrosarlo. Estático. -->
		<path
			d={trazado.columna}
			fill="none"
			stroke="color-mix(in oklab, var(--color-cian-400) 14%, transparent)"
			stroke-width="5"
		/>
		<path
			d={trazado.columna}
			fill="none"
			stroke="color-mix(in oklab, var(--color-cian-400) 55%, var(--color-borde-fuerte))"
			stroke-width="1.5"
		/>

		{#each trazado.ramas as rama, i (i)}
			<path
				d={rama.d}
				fill="none"
				stroke="color-mix(in oklab, var(--color-acento-400) 60%, var(--color-borde-fuerte))"
				stroke-width="1.5"
			/>
			<circle
				cx={rama.union.x}
				cy={rama.union.y}
				r="5.5"
				fill="var(--color-fondo)"
				stroke="color-mix(in oklab, var(--color-acento-400) 70%, transparent)"
				stroke-width="1.25"
			/>
			<circle cx={rama.union.x} cy={rama.union.y} r="2" fill="var(--color-acento-400)" />
		{/each}

		<!-- Portales: una ranura donde el pulso entra y otra por donde reaparece. Ambas
		     destellan justo cuando el pulso salta (mismo `dur` y fase que su `animateMotion`). -->
		{#each trazado.portales as portal, i (i)}
			{#each [portal.arriba, portal.abajo] as p, j (j)}
				{#each PULSOS as n (n)}
					<circle cx={p.x} cy={p.y} r="18" fill="url(#cf-destello)" opacity="0" class="pulso">
						<animate
							attributeName="opacity"
							values="0;1;0;0"
							keyTimes="0;0.012;0.07;1"
							dur="{duracion}s"
							begin="{inicio(n) + (portal.en / trazado.largo) * duracion - 0.12}s"
							repeatCount="indefinite"
						/>
					</circle>
				{/each}
				<rect
					x={p.x - 9}
					y={p.y - 3.5}
					width="18"
					height="7"
					rx="3.5"
					fill="var(--color-fondo)"
					stroke="color-mix(in oklab, var(--color-cian-400) 75%, transparent)"
					stroke-width="1.25"
				/>
				<rect x={p.x - 4} y={p.y - 1} width="8" height="2" rx="1" fill="var(--color-cian-400)" />
			{/each}
		{/each}

		{#each PULSOS as n (n)}
			<!-- Oculto hasta su `begin`: antes de arrancar se quedaría en la esquina (0, 0). -->
			<circle r="7" fill="url(#cf-pulso)" class="pulso" visibility="hidden">
				<set attributeName="visibility" to="visible" begin="{inicio(n)}s" />
				<animateMotion
					path={trazado.recorrido}
					dur="{duracion}s"
					begin="{inicio(n)}s"
					repeatCount="indefinite"
				/>
			</circle>
		{/each}
	</svg>
{/if}

<style>
	svg {
		animation: aparecer 1.2s var(--ease-salida) both;
	}

	@keyframes aparecer {
		from {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.pulso {
			display: none;
		}
	}
</style>
