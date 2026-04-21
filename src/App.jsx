import './App.css'

const products = [
  { id: 1, name: 'Vaso para Plantas - Preto', desc: 'Vaso com acabamento opaco preto', price: 'R$ 29,90' },
  { id: 2, name: 'Porta Canetas - Preto', desc: 'Porta Canetas em PLA preto', price: 'R$ 29,90' },
  { id: 3, name: 'Porta Palhetas', desc: 'Porta palhetas impressa em PETG', price: 'R$ 19,90' },
]

function ProductCard({ name, desc, price }) {
  return (
    <div className="card">
      <div className="card-icon" />
      <h3>{name}</h3>
      <p className="desc">{desc}</p>
      <p className="price">{price}</p>
      <button>Adicionar</button>
    </div>
  )
}


function App() {
  return (
    <div className="page">
      <header className="header">
        <h1>Lume3D</h1>
        <p>Plataforma de produtos impressos em 3D</p>
      </header>
      <div className="products">
        {products.map(p => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
      <footer className="footer">
        Lume3D © 2025 — Todos os direitos reservados
      </footer>
    </div>
  )
}

export default App