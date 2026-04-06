const ProductList = ({ product }) => {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} className="card-img" />
      <div className="card-body">
        <h2 className="card-title">{product.title}</h2>
        <p className="card-price">${product.price}</p>
        <p className="card-text">{product.description.substring(0, 100)}...</p>
        <button className="add-to-cart">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductList