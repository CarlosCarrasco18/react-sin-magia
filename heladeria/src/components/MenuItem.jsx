import { useState } from "react";

const formatPrice = (price) =>
  new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
  }).format(price);

const MenuItem = ({ menuItem }) => {
  const [soldOut, setSoldOut] = useState(!menuItem.inStock);
  const [veces, setVeces] = useState(0);

  const handleSoldOut = () => {
    setSoldOut(true);
    setVeces(veces + 1);
  };

  return (
    <article className="menu-item" aria-labelledby={`menu-item-${menuItem.id}-name`}>
      <img src={menuItem.iceCream.imagePath} alt="" />
      <h3 id={`menu-item-${menuItem.id}-name`}>{menuItem.iceCream.name}</h3>
      <p className="menu-item-description">{menuItem.description}</p>
      <p className="menu-item-price">{formatPrice(menuItem.price)}</p>

      <p className="menu-item-stock" aria-live="polite">
        {soldOut ? "Agotado" : "Disponible hoy"}
      </p>

      <button type="button" onClick={handleSoldOut} disabled={soldOut}>
        Marcar como agotado
      </button>

      <p>Veces pulsado: {veces}</p>
    </article>
  );
};

export default MenuItem;
