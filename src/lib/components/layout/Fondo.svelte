<script lang="ts">
	let luz: HTMLDivElement | undefined;

	// Luz que sigue al cursor por toda la página. Se mueve con `transform` sobre una
	// sola capa, con suavizado exponencial para que arrastre un poco de inercia.
	$effect(() => {
		if (!luz) return;
		const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
		const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!fino || reducido) return;

		let objetivoX = window.innerWidth / 2;
		let objetivoY = window.innerHeight / 3;
		let x = objetivoX;
		let y = objetivoY;
		let fotograma = 0;

		const nodo = luz;
		nodo.style.opacity = '1';

		function animar() {
			x += (objetivoX - x) * 0.12;
			y += (objetivoY - y) * 0.12;
			nodo.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
			if (Math.abs(objetivoX - x) + Math.abs(objetivoY - y) > 0.5) {
				fotograma = requestAnimationFrame(animar);
			} else {
				fotograma = 0;
			}
		}

		function alMover(e: PointerEvent) {
			objetivoX = e.clientX;
			objetivoY = e.clientY;
			if (!fotograma) fotograma = requestAnimationFrame(animar);
		}

		window.addEventListener('pointermove', alMover, { passive: true });
		animar();
		return () => {
			window.removeEventListener('pointermove', alMover);
			if (fotograma) cancelAnimationFrame(fotograma);
		};
	});
</script>

<!--
	Lienzo: aurora de color que deriva despacio y se desplaza con el scroll, retícula de
	puntos como el canvas de n8n, luz del cursor y grano. Las conexiones con pulsos viven
	en la portada (`ConexionesPortada`), que es donde tienen a qué conectarse.
-->
<div class="fondo" aria-hidden="true">
	<div class="aurora">
		<span class="mancha lima"></span>
		<span class="mancha cian"></span>
		<span class="mancha violeta"></span>
		<span class="mancha lima-baja"></span>
	</div>
	<div class="reticula puntos"></div>
	<div class="luz" bind:this={luz}></div>
	<div class="ruido"></div>
</div>

<style>
	.fondo {
		position: fixed;
		inset: 0;
		z-index: -1;
		overflow: hidden;
		pointer-events: none;
		/* Negro con un leve tinte frío abajo: el plano ya no es un negro plano. */
		background:
			linear-gradient(180deg, transparent 40%, rgb(14 22 30 / 0.55) 100%), var(--color-fondo);
		contain: strict;
	}

	/*
	 * Aurora: cuatro manchas de color (degradados radiales que ya terminan en
	 * transparente, sin `filter: blur`). Cada una deriva con `transform` en su propia
	 * capa y el conjunto sube y gira un poco con el scroll (`animation-timeline`): todo
	 * lo resuelve el compositor, sin repintar ni JavaScript.
	 */
	.aurora {
		position: absolute;
		inset: -25% -15%;
	}

	@supports (animation-timeline: scroll()) {
		.aurora {
			animation: recorrer linear both;
			animation-timeline: scroll(root block);
		}
	}

	@keyframes recorrer {
		to {
			transform: translate3d(0, -18%, 0) rotate(-14deg);
		}
	}

	.mancha {
		position: absolute;
		border-radius: 9999px;
		will-change: transform;
	}

	.lima {
		top: 8%;
		right: 8%;
		width: 58vmax;
		height: 48vmax;
		background: radial-gradient(
			closest-side,
			color-mix(in oklab, var(--color-acento-400) 30%, transparent),
			color-mix(in oklab, var(--color-acento-500) 10%, transparent) 55%,
			transparent
		);
		--a: -6vmax, 4vmax;
		--b: 4vmax, -3vmax;
		animation: derivar 26s ease-in-out infinite alternate;
	}

	.cian {
		top: 26%;
		right: -6%;
		width: 44vmax;
		height: 44vmax;
		background: radial-gradient(
			closest-side,
			color-mix(in oklab, var(--color-cian-400) 24%, transparent),
			transparent
		);
		--a: 5vmax, 6vmax;
		--b: -7vmax, -2vmax;
		animation: derivar 32s ease-in-out infinite alternate;
	}

	.violeta {
		top: 44%;
		left: 4%;
		width: 52vmax;
		height: 42vmax;
		background: radial-gradient(
			closest-side,
			color-mix(in oklab, var(--color-violeta-400) 20%, transparent),
			transparent
		);
		--a: 8vmax, -4vmax;
		--b: -3vmax, 5vmax;
		animation: derivar 38s ease-in-out infinite alternate;
	}

	.lima-baja {
		bottom: 0;
		left: 30%;
		width: 50vmax;
		height: 36vmax;
		background: radial-gradient(
			closest-side,
			color-mix(in oklab, var(--color-acento-400) 14%, transparent),
			transparent
		);
		--a: -5vmax, -4vmax;
		--b: 6vmax, 3vmax;
		animation: derivar 44s ease-in-out infinite alternate;
	}

	@keyframes derivar {
		from {
			transform: translate3d(var(--a), 0) scale(1);
		}
		to {
			transform: translate3d(var(--b), 0) scale(1.12);
		}
	}

	@media (max-aspect-ratio: 1/1) {
		.lima {
			top: 2%;
			right: -20%;
			width: 70vmax;
			height: 50vmax;
		}
		.cian {
			top: 30%;
			right: -30%;
		}
		.violeta {
			top: 52%;
			left: -30%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.mancha {
			animation: none;
			will-change: auto;
		}
	}

	/* Retícula del lienzo (`.reticula` de layout.css) más abierta y tenue, que se
	   desvanece hacia abajo y hacia los bordes. */
	.puntos {
		position: absolute;
		inset: 0;
		--reticula-paso: 28px;
		--reticula-color: rgb(255 255 255 / 0.09);
		mask-image: radial-gradient(ellipse 85% 75% at 60% 0%, #000 25%, transparent 100%);
		/* Capa propia: la máscara se calcula una vez y no al cambiar lo que hay encima. */
		transform: translateZ(0);
	}

	.luz {
		position: absolute;
		top: 0;
		left: 0;
		width: 640px;
		height: 640px;
		border-radius: 9999px;
		background: radial-gradient(
			circle,
			color-mix(in oklab, var(--color-acento-400) 7%, transparent),
			transparent 60%
		);
		opacity: 0;
		transition: opacity 1s ease;
		will-change: transform;
	}

	.ruido {
		position: absolute;
		inset: 0;
		opacity: 0.035;
		transform: translateZ(0);
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");
	}
</style>
