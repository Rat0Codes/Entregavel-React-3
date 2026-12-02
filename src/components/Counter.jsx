function Counter({ contador, setContador }) {
  return (
    <section className="mt-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.035] p-5 sm:flex-row sm:items-center sm:justify-between">
      <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Parte 1 · useState</p><p className="mt-2 text-sm text-slate-300">Contador de interação: <strong className="text-white">{contador}</strong></p></div>
      <div className="flex gap-2"><button onClick={() => setContador(contador - 1)} className="h-9 w-9 rounded-lg border border-white/10 text-lg text-slate-300 hover:bg-white/10">−</button><button onClick={() => setContador(contador + 1)} className="h-9 w-9 rounded-lg bg-cyanx font-bold text-ink hover:bg-cyan-300">+</button></div>
    </section>
  )
}

export default Counter
