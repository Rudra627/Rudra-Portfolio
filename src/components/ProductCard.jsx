import '../style/ProductCard.css'

const ProductCard = ({ product }) => {
  if (!product) return null

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.thumbnail || product.images?.[0]} alt={product.title} />
      </div>

      <div className="product-content">
        <h2>{product.title}</h2>

        <p className="description">{product.description}</p>

        <div className="product-info">
          <p>
            <strong>Category:</strong> <span>{product.category}</span>
          </p>

          <p>
            <strong>Price:</strong> <span>${product.price}</span>
          </p>

          <p>
            <strong>Rating:</strong> <span>{product.rating}/5</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductCard