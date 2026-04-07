import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import History from "./pages/History";

function App() {
  return (
    // Uygulamamızı Router kapsayıcısına alıyoruz
    <BrowserRouter>
      <Routes>
        {/* Ana sayfa ( / ) açıldığında Home bileşenini göster */}
        <Route path="/" element={<Home />} />

        {/* Geçmiş sayfası ( /history ) açıldığında History bileşenini göster */}
        <Route path="/history" element={<History />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
