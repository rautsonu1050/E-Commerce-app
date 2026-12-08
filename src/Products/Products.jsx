import "./Products.css";

const Products = ({ result }) => {
  return (
    <section className="card-container">
      {result.length > 0 ? (
        result
      ) : (
        <p className="no-products">No shoes match your selected filters.</p>
      )}
    </section>
  );
};

export default Products;