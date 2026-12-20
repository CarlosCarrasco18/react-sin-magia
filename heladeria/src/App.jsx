import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import MenuItem from "./components/MenuItem.jsx";
import initialMenuItems from "./data/menu.js";

const filterOptions = {
  all: {
    label: "Todos los sabores",
    test: () => true,
  },
  available: {
    label: "Solo disponibles",
    test: (menuItem) => menuItem.inStock,
  },
  soldOut: {
    label: "Solo agotados",
    test: (menuItem) => !menuItem.inStock,
  },
};

const buildTitle = (available, total) =>
  `Disponibles: ${available} de ${total} · La Heladería`;

const App = () => {
  const [menuItems, setMenuItems] = useState(initialMenuItems);
  const [filter, setFilter] = useState("all");

  const handleSoldOut = (id) => {
    setMenuItems(
      menuItems.map((menuItem) =>
        menuItem.id === id ? { ...menuItem, inStock: false } : menuItem
      )
    );
  };

  const visibleItems = menuItems.filter(filterOptions[filter].test);

  const availableCount = menuItems.filter(
    (menuItem) => menuItem.inStock
  ).length;

  const total = menuItems.length;

  useEffect(() => {
    document.title = buildTitle(availableCount, total);
  }, [availableCount, total]);

  return (
    <>
      <main>
        <Header />

        <Panel title="Sabores de hoy">
          <fieldset>
            <legend>Mostrar</legend>
            {Object.entries(filterOptions).map(([key, option]) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {option.label}
              </button>
            ))}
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
        </Panel>
      </main>

      <Footer />
    </>
  );
};

export default App;
