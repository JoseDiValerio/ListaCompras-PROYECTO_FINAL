import { useEffect, useState } from 'react'
import ProductItem from './components/ProductItem.jsx'
import PurchaseHistory from './components/PurchaseHistory.jsx'

function App() {
  // Al iniciar, recuperamos los datos guardados en el navegador.
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('listaCompraReact')
    return savedProducts ? JSON.parse(savedProducts) : []
  })

  const [history, setHistory] = useState(() => {
    const savedHistory = localStorage.getItem('historialCompraReact')
    return savedHistory ? JSON.parse(savedHistory) : []
  })

  const [productName, setProductName] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [ascending, setAscending] = useState(true)

  // Cada vez que cambia la lista o el historial, guardamos los datos.
  useEffect(() => {
    localStorage.setItem('listaCompraReact', JSON.stringify(products))
  }, [products])

  useEffect(() => {
    localStorage.setItem('historialCompraReact', JSON.stringify(history))
  }, [history])

  // Agrega un producto. El formulario también permite usar la tecla Enter.
  function addProduct(event) {
    event.preventDefault()
    const cleanName = productName.trim()

    if (cleanName === '') {
      setError('Escribe el nombre de un producto antes de agregarlo.')
      return
    }

    const newProduct = {
      id: Date.now(),
      name: cleanName,
      quantity: quantity,
      completed: false,
    }

    setProducts([...products, newProduct])
    setProductName('')
    setQuantity(1)
    setError('')
  }

  // Cambia entre comprado y pendiente.
  function toggleProduct(productId) {
    const updatedProducts = products.map((product) => {
      if (product.id === productId) {
        return { ...product, completed: !product.completed }
      }
      return product
    })
    setProducts(updatedProducts)
  }

  // Elimina solamente el producto seleccionado.
  function deleteProduct(productId) {
    setProducts(products.filter((product) => product.id !== productId))
  }

  // Marca todos los productos o los deja pendientes si ya estaban marcados.
  function toggleAll() {
    const allCompleted = products.length > 0 && products.every((product) => product.completed)
    setProducts(products.map((product) => ({ ...product, completed: !allCompleted })))
  }

  // Alterna el orden alfabético entre A-Z y Z-A.
  function sortProducts() {
    const sortedProducts = [...products].sort((a, b) => {
      return ascending
        ? a.name.localeCompare(b.name, 'es', { sensitivity: 'base' })
        : b.name.localeCompare(a.name, 'es', { sensitivity: 'base' })
    })
    setProducts(sortedProducts)
    setAscending(!ascending)
  }

  // Registra en el historial los productos marcados como comprados.
  function finishPurchase() {
    if (products.length === 0) {
      setMessage('No hay productos en la lista.')
      return
    }

    const boughtProducts = products.filter((product) => product.completed)
    if (boughtProducts.length === 0) {
      setMessage('Marca al menos un producto como comprado.')
      return
    }

    const newPurchase = {
      id: Date.now(),
      date: new Date().toLocaleString('es-DO'),
      items: boughtProducts,
    }

    setHistory([...history, newPurchase])
    setProducts(products.filter((product) => !product.completed))
    setMessage('¡Compra registrada correctamente!')
  }

  const pendingCount = products.filter((product) => !product.completed).length
  const completedCount = products.length - pendingCount

  return (
    <main className="page">
      <section className="app-card">
        <header className="header">
          <div className="logo">🛒</div>
          <p className="eyebrow">ORGANIZA TUS COMPRAS</p>
          <h1>Mi lista de la compra</h1>
          <p className="subtitle">Anota lo que necesitas y lleva el control de tus compras.</p>
        </header>

        <form className="add-form" onSubmit={addProduct}>
          <label htmlFor="productName">Nombre del producto</label>
          <div className="form-row">
            <input id="productName" type="text" placeholder="Ej. Leche, arroz, pan..." value={productName} 
              onChange={(event) => setProductName(event.target.value)}
            />
            <div className="quantity-control" aria-label="Cantidad">
              <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>
          <button className="primary-button" type="submit">Agregar producto <span>+</span></button>
          {error && <p className="feedback error">{error}</p>}
        </form>

        <div className="toolbar">
          <button type="button" className="secondary-button" onClick={toggleAll} disabled={products.length === 0}>
            Marcar / desmarcar todos
          </button>
          <button type="button" className="secondary-button" onClick={sortProducts} disabled={products.length < 2}>
            Ordenar ({ascending ? 'A-Z' : 'Z-A'})
          </button>
        </div>

        <section className="list-section">
          <div className="section-heading">
            <h2>Productos</h2>
            <span className="pending-badge">{pendingCount} pendientes</span>
          </div>
          <p className="count-text">Total: {products.length} · Comprados: {completedCount}</p>

          {products.length === 0 ? (
            <div className="empty-state">
              <span>🧺</span>
              <p>Tu lista está vacía.</p>
              <small>Agrega tu primer producto usando el formulario.</small>
            </div>
          ) : (
            <ul className="product-list">
              {products.map((product) => (
                <ProductItem
                  key={product.id}
                  product={product}
                  onToggle={toggleProduct}
                  onDelete={deleteProduct}
                />
              ))}
            </ul>
          )}
        </section>

        <section className="purchase-section">
          <button type="button" className="purchase-button" onClick={finishPurchase}>
            🛍️ Registrar compra
          </button>
          {message && <p className="feedback">{message}</p>}
        </section>

        <PurchaseHistory purchases={history} />
        <footer>Los datos se guardan automáticamente en este navegador.</footer>
      </section>
    </main>
  )
}

export default App
