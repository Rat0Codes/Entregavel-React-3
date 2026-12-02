import ProductCard from './ProductCard'

function ProductList({ products, onAdd, produtoAdicionado }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} isAdded={produtoAdicionado === product.id} />)}
    </div>
  )
}

export default ProductList
