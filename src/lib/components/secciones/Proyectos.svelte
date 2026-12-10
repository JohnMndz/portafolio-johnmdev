<script lang="ts">
	import { PROYECTOS } from '$lib/data/proyectos';
	import Seccion from '$lib/components/ui/Seccion.svelte';
	import TituloSeccion from '$lib/components/ui/TituloSeccion.svelte';
	import Tarjeta from '$lib/components/ui/Tarjeta.svelte';
	import Etiqueta from '$lib/components/ui/Etiqueta.svelte';
	import Revelar from '$lib/components/ui/Revelar.svelte';
</script>

<Seccion id="proyectos">
	<Revelar>
		<TituloSeccion
			indice="03"
			etiqueta="Proyectos"
			titulo="Proyectos propios,"
			destacado="mismo estándar."
			bajada="Lo que construyo por mi cuenta para resolver problemas reales de producto."
		/>
	</Revelar>

	<div class="space-y-4">
		{#each PROYECTOS as proyecto (proyecto.nombre)}
			<Revelar>
				<Tarjeta class="sm:p-10">
					<div class="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
						<div>
							<p class="font-mono text-[11px] tracking-[0.14em] text-tinta-tenue uppercase">
								{proyecto.tipo}
							</p>
							<h3 class="mt-3 text-3xl font-semibold tracking-tight text-tinta">
								{proyecto.nombre}
							</h3>
							<p class="mt-2 text-lg tracking-tight text-pretty text-acento-300/90">
								{proyecto.gancho}
							</p>
							<p class="mt-5 text-[15px] leading-relaxed text-pretty text-tinta-suave">
								{proyecto.descripcion}
							</p>
							<div class="mt-6 flex flex-wrap gap-1.5">
								{#each proyecto.tecnologias as tec (tec)}
									<Etiqueta label={tec} />
								{/each}
							</div>
						</div>

						<div class="border-t border-borde pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
							<h4 class="font-mono text-[11px] tracking-[0.14em] text-tinta-tenue uppercase">
								Qué construí
							</h4>
							<ol class="mt-5 space-y-4">
								{#each proyecto.aportes as aporte, i (aporte)}
									<li class="flex gap-4">
										<span class="pt-0.5 font-mono text-xs text-acento-400">
											{String(i + 1).padStart(2, '0')}
										</span>
										<p class="text-[15px] leading-relaxed text-pretty text-tinta-suave">{aporte}</p>
									</li>
								{/each}
							</ol>
						</div>
					</div>
				</Tarjeta>
			</Revelar>
		{/each}
	</div>
</Seccion>
