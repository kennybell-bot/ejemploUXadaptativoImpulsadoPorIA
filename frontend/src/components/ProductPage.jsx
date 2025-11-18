import React, { useState } from 'react'
import '../styles/ProductPage.css'

function FrequentBuyer() {
  return (
    <div className="product-card">
      <div className="image-wrap">
        <img
          className="product-image"
          src="/images/fbuyer.jpg"
          alt="producto"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://via.placeholder.com/420x300?text=Camiseta'; }}
        />
        <div className="badge">-33%</div>
        <button className="fav-btn" aria-label="Favorito">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ef4444" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      <div className="card-body">
        <h3 className="product-title">Camiseta Básica Blanca</h3>
        <div className="price-row">
          <span className="price-current">$39.99</span>
          <span className="price-old">$59.99</span>
        </div>
        <div className="rating">
          <div className="stars">★★★★★</div>
          <div className="reviews">(124 reseñas)</div>
        </div>
        <button className="add-cart-btn">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 6h15l-1.5 9h-11z"></path>
            <circle cx="9" cy="20" r="1"></circle>
            <circle cx="18" cy="20" r="1"></circle>
          </svg>
          Agregar al Carrito
        </button>
      </div>
    </div>
  )
}

function NewCautious() {
  const [qty, setQty] = useState(1)
  const price = 189.99
  const total = (price * qty).toFixed(2)
  return (
    <div className="product-detail-card">
      <div className="product-detail">
        <div className="product-left">
          <div className="image-wrap">
            <img className="product-image-large" src="/images/ncautions.jpg" alt="producto" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://via.placeholder.com/540x420?text=Producto'; }} />
            <div className="badge">-24%</div>
            <button className="fav-btn" aria-label="Favorito">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ef4444" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="product-right">
          <h1 className="product-title large">Chaqueta de Cuero Premium</h1>
          <div className="rating">
            <div className="stars">★★★★★</div>
            <div className="reviews">(3 reseñas)</div>
          </div>
          <div className="price-row">
            <span className="price-current big">$189.99</span>
            <span className="price-old">$249.99</span>
          </div>
          <p className="product-desc">Chaqueta de cuero genuino de alta calidad, perfecta para un look sofisticado.</p>
          <p className="product-meta">Color: <strong>Negro</strong></p>

          <div className="section size-section">
            <h3>Selecciona tu Talla</h3>
            <div className="size-selector">
              {['XS','S','M','L','XL','XXL'].map(s => (
                <button key={s} className="size-btn">{s}</button>
              ))}
            </div>
          </div>

          <div className="section reviews-section">
            <h3>Reseñas de Clientes</h3>
            <div className="review-item">
              <div className="review-head">
                <strong>María García</strong>
                <div className="review-meta">15 Nov 2024</div>
              </div>
              <div className="review-stars">★★★★★ <span className="verified-pill">Compra verificada</span></div>
              <p>Excelente calidad. La chaqueta es perfecta, el cuero es suave y bien confeccionado. Totalmente recomendada.</p>
            </div>
            <div className="review-item">
              <div className="review-head">
                <strong>Carlos López</strong>
                <div className="review-meta">10 Nov 2024</div>
              </div>
              <div className="review-stars">★★★★☆ <span className="verified-pill">Compra verificada</span></div>
              <p>Muy buena chaqueta. La única observación es que tardó un poco en llegar, pero el producto vale la pena.</p>
            </div>
            <div className="review-item">
              <div className="review-head">
                <strong>Ana Rodríguez</strong>
                <div className="review-meta">5 Nov 2024</div>
              </div>
              <div className="review-stars">★★★★★ <span className="verified-pill">Compra verificada</span></div>
              <p>Increíble. Es la segunda vez que compro en esta tienda y no decepcionan. Muy recomendado.</p>
            </div>
          </div>

          <div className="section verify-section">
            <h3>Verifica tus datos</h3>
            <div className="verify-grid">
              <div><label>Nombre</label><div className="verify-box">Pablo</div></div>
              <div><label>Dirección</label><div className="verify-box">Calle Falsa 123</div></div>
            </div>
          </div>

        </div>
      </div>

      <div className="cart-footer">
        <div className="qty-control">
          <button onClick={() => setQty(q => Math.max(1, q-1))}>-</button>
          <div className="qty">{qty}</div>
          <button onClick={() => setQty(q => q+1)}>+</button>
        </div>
        <div className="total">Total <div className="total-amount">${total}</div></div>
        <button className="add-cart-btn wide">Agregar al Carrito</button>
      </div>
    </div>
  )
}

function VisualBrowser() {
  const items = [
    { id: 1, name: 'Camiseta Básica', price: '$19.99' },
    { id: 2, name: 'Pantalones Clásicos', price: '$49.99' },
    { id: 3, name: 'Zapatillas Urbanas', price: '$79.99' },
    { id: 4, name: 'Bolso de Cuero', price: '$129.99' },
    { id: 5, name: 'Reloj Minimal', price: '$159.99' },
    { id: 6, name: 'Gafas de Sol', price: '$29.99' }
  ]

  return (
    <div className="product-page">
      <h2>Explora productos</h2>
      <div className="visual-grid">
        {items.map(item => (
          <div key={item.id} className="visual-card">
            <div className="visual-image-wrap">
              <img
                src={`/images/visual_${item.id}.jpg`}
                alt={item.name}
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `https://via.placeholder.com/300x300?text=${encodeURIComponent(item.name)}` }}
              />
            </div>
            <div className="visual-info">
              <h4 className="visual-title">{item.name}</h4>
              <div className="visual-price">{item.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ProductPage({ categoryCode }) {
  if (categoryCode === null || categoryCode === undefined) {
    return <div className="placeholder-text">Seleccione un perfil para ver la adaptación.</div>
  }

  switch (categoryCode) {
    case 0:
      return <FrequentBuyer />
    case 1:
      return <NewCautious />
    case 2:
      return <VisualBrowser />
    default:
      return <div>Categoria desconocida</div>
  }
}
