import { useState } from 'react'
import Counter from './components/Counter'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

const products = [
  { id: 1, name: 'Caderno Nebula', detail: 'Papel pontilhado · 96 folhas', price: 32.9, emoji: '📓', color: 'from-cyan-400/30 to-blue-500/10' },
  { id: 2, name: 'Caneta Orbit', detail: 'Tinta preta · ponta 0.5 mm', price: 14.9, emoji: '🖊️', color: 'from-violet-400/30 to-fuchsia-500/10' },
  { id: 3, name: 'Estojo Lunar', detail: 'Canvas reciclado · azul noite', price: 45, emoji: '🧰', color: 'from-orange-300/30 to-rose-500/10' },
]

const money = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function App() {
  const [contador, setContador] = useState(0)
  const [carrinho, setCarrinho] = useState([])
  const [produtoAdicionado, setProdutoAdicionado] = useState(null)

  function adicionarProduto(produto) {
    // O spread cria um novo array e o React percebe a mudança.
    setCarrinho([...carrinho, produto])
    setProdutoAdicionado(produto.id)
    setTimeout(() => setProdutoAdicionado(null), 1200)
  }

  function removerProduto(produto) {
    const indice = carrinho.indexOf(produto)
    const novoCarrinho = [...carrinho]
    novoCarrinho.splice(indice, 1)
    setCarrinho(novoCarrinho)
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed -left-40 -top-40 h-96 w-96 rounded-full bg-cyanx/10 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-40 -right-40 h-96 w-96 rounded-full bg-coral/10 blur-3xl" />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7 lg:px-8">
        <div className="flex items-center gap-3 font-semibold tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-xl bg-cyanx text-lg text-ink">✦</span> Studio Orbital</div>
        <span className="rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-slate-400">ENTREGÁVEL 03 · REACT</span>
      </nav>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 pt-8 lg:grid-cols-[1fr_380px] lg:px-8 lg:pt-16">
        <div>
          <div className="mb-12 max-w-2xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-cyanx">Coleção de papelaria</p>
            <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.05em] text-white sm:text-7xl">Ideias que<br /><span className="text-cyanx">ganham forma.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-400">Objetos para organizar pensamentos, começar projetos e deixar o dia um pouco mais seu.</p>
          </div>

          <ProductList products={products} onAdd={adicionarProduto} produtoAdicionado={produtoAdicionado} />
          <Counter contador={contador} setContador={setContador} />
        </div>

        <Cart carrinho={carrinho} onRemove={removerProduto} />
      </section>
      <footer className="mx-auto max-w-6xl border-t border-white/10 px-6 py-6 text-xs text-slate-600 lg:px-8">React + useState + spread operator · feedback visual com Tailwind</footer>
    </main>
  )
}

export default App
