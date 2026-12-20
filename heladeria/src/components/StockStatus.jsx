const StockStatus = ({ inStock }) => (
  <p className="menu-item-stock" aria-live="polite">
    {inStock ? "Disponible hoy" : <strong>Agotado</strong>}
  </p>
);

export default StockStatus;
