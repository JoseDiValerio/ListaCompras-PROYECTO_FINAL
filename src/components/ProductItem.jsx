function ProductItem({ product, onToggle, onDelete }) {
  return (
    <li className={`product-item ${product.completed ? 'completed' : ''}`}>
      <label className="product-info">
        <input type="checkbox" checked={product.completed} onChange={() => onToggle(product.id)}/>
        <span className="product-name">{product.name}</span>
        <span className="quantity-tag">x{product.quantity}</span>
      </label>

      <button type="button" className="delete-button" onClick={() => onDelete(product.id)} 
        aria-label={`Eliminar ${product.name}`}>Eliminar
      </button>
    </li>
  )
}

export default ProductItem
