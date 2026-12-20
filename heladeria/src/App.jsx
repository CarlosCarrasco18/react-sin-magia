import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import MenuItem from "./components/MenuItem.jsx";

const menuItemInicial = {
  id: 1,
  iceCream: {
    id: 3,
    name: "Mora silvestre",
    imagePath: "/images/mora.svg",
  },
  price: 1.5,
  description: "Mora de Ambato con un toque de limón.",
  inStock: true,
  quantity: 3,
};

const App = () => {
  const [menuItem, setMenuItem] = useState(menuItemInicial);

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
