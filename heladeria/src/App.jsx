import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import MenuItem from "./components/MenuItem.jsx";
import menuItems from "./data/menu.js";

const App = () => {
  const [menuItem, setMenuItem] = useState(menuItems[0]);

  const handleSoldOut = () => {
    setMenuItem({ ...menuItem, inStock: false });
  };

  return (
    <>
      <main>
        <Header />

        <Panel title="Sabores de hoy">
          <MenuItem menuItem={menuItem} onSoldOut={handleSoldOut} />
        </Panel>
      </main>

      <Footer />
    </>
  );
};

export default App;
