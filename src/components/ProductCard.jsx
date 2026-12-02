function ProductCard({ product, onAdd, isAdded }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.045] p-4 transition hover:-translate-y-1 hover:border-cyanx/40">
      <div className={`mb-5 grid aspect-square place-items-center rounded-2xl bg-gradient-to-br ${product.color} text-6xl`}>{product.emoji}</div>
      <p className="text-base font-semibold text-white">{product.name}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{product.detail}</p>
      <div className="mt-5 flex items-center justify-between gap-2">
        <span className="font-medium text-slate-200">R$ {product.price.toFixed(2).replace('.', ',')}</span>
        <button onClick={() => onAdd(product)} className={`rounded-xl px-3 py-2 text-xs font-semibold ${isAdded ? 'bg-cyanx text-ink' : 'bg-white/10 text-white hover:bg-white/20'}`}>{isAdded ? 'Adicionado ✓' : 'Adicionar'}</button>
      </div>
    </article>
  )
}

export default ProductCard
