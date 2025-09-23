export const FilterGrocery = ({ setInStock, inStock }) => {
  return (
    <label>
      <input
        type="checkbox"
        checked={inStock}
        onChange={(e) => setInStock(e.target.checked)}
      />
      Only show products in stock
    </label>
  );
};
