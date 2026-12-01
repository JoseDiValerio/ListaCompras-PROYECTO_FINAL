function PurchaseHistory({ purchases }) {
  return (
    <section className="history-section">
      <div className="section-heading">
        <h2>Historial de compras</h2>
        <span className="history-count">{purchases.length}</span>
      </div>

      {purchases.length === 0 ? (
        <p className="history-empty">Todavía no has registrado compras.</p>
      ) : (
        <div className="history-list">
          {purchases.map((purchase, index) => (
            <article className="history-card" key={purchase.id}>
              <div className="history-title">
                <strong>Compra #{index + 1}</strong>
                <span>{purchase.date}</span>
              </div>
              <ul>
                {purchase.items.map((item) => (
                  <li key={item.id}>{item.name} · Cantidad: {item.quantity}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default PurchaseHistory
