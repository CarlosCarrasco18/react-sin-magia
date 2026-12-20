import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import MenuItem from "./components/MenuItem.jsx";
import initialMenuItems from "./data/menu.js";

const App = () => {
  const [menuItems, setMenuItems] = useState(initialMenuItems);

  const handleSoldOut = (id) => {
    setMenuItems(
      menuItems.map((menuItem) =>
        menuItem.id === id ? { ...menuItem, inStock: false } : menuItem
      )
    );
  };

  return (
    <>
      <main>
        <Header />

        <Panel title="Sabores de hoy">
          <ul className="menu-list">
            {menuItems.map((menuItem) => (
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
