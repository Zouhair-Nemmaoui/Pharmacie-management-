import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidbar from "./components/Sidbar/Sidbar";
import Dashboard from "./pages/Dashboard";
import Medikamente from "./pages/Medikamente";
import Client from "./pages/Client";
import Shop from "./pages/Shop";
import { useState } from "react";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <BrowserRouter>
      <Sidbar dark={dark} onToggleTheme={() => setDark(d => !d)} />

      <div className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/medikamente" element={<Medikamente/>} />
          <Route path="/client" element={<Client />} />
          <Route path="/shop" element={<Shop />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;