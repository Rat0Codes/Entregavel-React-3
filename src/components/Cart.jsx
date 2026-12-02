import { useState } from 'react'

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function Cart({ carrinho, onRemove }) {
  const [nome, setNome] = useState('')
  const [enviado, setEnviado] = useState(false)
  const total = carrinho.reduce((soma, produto) => soma + produto.price, 0)
  const nomeInvalido = enviado && nome.trim() === ''

  function finalizarPedido(event) {
    event.preventDefault()
    setEnviado(true)
    if (nome.trim() !== '') alert(`Pedido de ${nome} recebido!`)
  }

  return (
    <aside className="h-fit rounded-[2rem] border border-white/10 bg-[#0d1b2c]/90 p-6 shadow-glow lg:sticky lg:top-6">
      <div className="flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyanx">Seu carrinho</p><h2 className="mt-2 text-2xl font-semibold text-white">Checkout</h2></div><span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-sm text-slate-300">{carrinho.length}</span></div>
      <div className="my-6 border-t border-white/10" />
      <div className="space-y-3">
        {carrinho.length === 0 && <div className="rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-slate-500">Seu carrinho está vazio.</div>}
        {carrinho.map((produto, indice) => <div key={`${produto.id}-${indice}`} className="flex items-center gap-3 rounded-2xl bg-white/[0.05] p-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-xl">{produto.emoji}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-white">{produto.name}</p><p className="text-xs text-slate-500">{formatarPreco(produto.price)}</p></div><button onClick={() => onRemove(produto)} className="text-xs text-slate-500 hover:text-coral">remover</button></div>)}
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5"><span className="text-sm text-slate-400">Total</span><span className="text-2xl font-semibold text-white">{formatarPreco(total)}</span></div>
      <form onSubmit={finalizarPedido} className="mt-7 space-y-4" noValidate>
        <div><label htmlFor="nome" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">Seu nome</label><input id="nome" value={nome} onChange={(event) => setNome(event.target.value)} placeholder="Como podemos te chamar?" className={`w-full rounded-xl border bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyanx ${nomeInvalido ? 'border-red-400' : 'border-white/10'}`} />{nomeInvalido && <p className="mt-2 text-xs text-red-300">Digite seu nome para continuar.</p>}</div>
        <button type="submit" className="w-full rounded-xl bg-coral px-4 py-3.5 text-sm font-bold text-ink hover:bg-orange-300">Finalizar pedido →</button>
      </form>
    </aside>
  )
}

export default Cart
