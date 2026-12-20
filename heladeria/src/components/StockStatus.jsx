const StockStatus = ({ inStock, quantity }) => {
  if (inStock && quantity < 5) {
    return (
      <p className="menu-item-stock" aria-live="polite">
        Quedan pocas unidades
      </p>
    );
  }

  if (inStock) {
    return (
      <p className="menu-item-stock" aria-live="polite">
        Disponible hoy
      </p>
    );
  }

  return (
    <p className="menu-item-stock" aria-live="polite">
      Agotado
    </p>
  );
};

export default StockStatus;
