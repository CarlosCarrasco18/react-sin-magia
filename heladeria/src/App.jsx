import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import MenuItem from "./components/MenuItem.jsx";
import initialMenuItems from "./data/menu.js";

const App = () => {
  const [menuItems, setMenuItems] = useState(initialMenuItems);
  const [showAll, setShowAll] = useState(true);

  const handleSoldOut = (id) => {
    setMenuItems(
      menuItems.map((menuItem) =>
        menuItem.id === id ? { ...menuItem, inStock: false } : menuItem
      )
    );
  };

  const visibleItems = menuItems.filter(
    (menuItem) => showAll || menuItem.inStock
  );

  return (
    <>
      <main>
        <Header />

        <Panel title="Sabores de hoy">
          <fieldset>
            <legend>Mostrar</legend>
            <button
              type="button"
              aria-pressed={showAll}
              onClick={() => setShowAll(true)}
            >
              Todos los sabores
            </button>
            <button
              type="button"
              aria-pressed={!showAll}
              onClick={() => setShowAll(false)}
            >
              Solo disponibles
            </button>
          </fieldset>

          <p aria-live="polite">
            Mostrando {visibleItems.length} de {menuItems.length} sabores
          </p>

          <ul className="menu-list">
            {visibleItems.map((menuItem) => (
              <li key={menuItem.id}>
                <MenuItem
                  menuItem={menuItem}
                  onSoldOut={() => handleSoldOut(menuItem.id)}
                />
              </li>
            ))}
          </ul>

          {visibleItems.length === 0 && <p>No quedan sabores disponibles</p>}
        </Panel>
      </main>

      <Footer />
    </>
  );
};

export default App;
