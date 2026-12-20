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

const App = () => {
  const [menuItems, setMenuItems] = useState(() => {
    const savedMenu = localStorage.getItem("heladeria-menu");
    if (savedMenu != null) {
      return JSON.parse(savedMenu);
    }
    return initialMenuItems;
  });
  const [filter, setFilter] = useState("all");
  const [saveMessage, setSaveMessage] = useState("");
  const [secondsSinceSave, setSecondsSinceSave] = useState(null);
  const hasSaved = secondsSinceSave !== null;
  const isCounting = hasSaved && secondsSinceSave < 60;

  const handleSoldOut = (id) => {
    setMenuItems(
      menuItems.map((menuItem) =>
        menuItem.id === id ? { ...menuItem, inStock: false } : menuItem
      )
    );
    setSaveMessage("");
  };

  const handleSave = () => {
    localStorage.setItem("heladeria-menu", JSON.stringify(menuItems));
    setSaveMessage("Menú guardado.");
    setSecondsSinceSave(0);
  };

  const visibleItems = menuItems.filter(filterOptions[filter].test);

  const availableCount = menuItems.filter(
    (menuItem) => menuItem.inStock
  ).length;

  useEffect(() => {
    document.title = `Disponibles: ${availableCount} · La Heladería`;
  }, [availableCount]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === "heladeria-menu" && event.newValue != null) {
        setMenuItems(JSON.parse(event.newValue));
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!isCounting) {
      return;
    }

    const intervalId = setInterval(() => {
      setSecondsSinceSave((seconds) => seconds + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isCounting]);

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

          <button type="button" onClick={handleSave}>
            Guardar el menú
          </button>
          <p aria-live="polite">{saveMessage}</p>
          {hasSaved && (
            <p>
              {isCounting
                ? `Guardado hace ${secondsSinceSave} s.`
                : "Guardado hace más de un minuto."}
            </p>
          )}
        </Panel>
      </main>

      <Footer />
    </>
  );
};

export default App;
