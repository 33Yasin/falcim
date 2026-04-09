import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import History from "./pages/History";
import Auth from "./pages/Auth";

function App() {
  // Kullanıcı giriş yapmış mı kontrol ediyoruz (Bileti var mı?)
  const isAuthenticated = !!localStorage.getItem("falcim_token");

  return (
    <BrowserRouter>
      <Routes>
        {/* Giriş yapılmışsa Home'a, yapılmamışsa Auth'a (Giriş sayfasına) yönlendir */}
        <Route
          path="/"
          element={isAuthenticated ? <Home /> : <Navigate to="/auth" />}
        />

        {/* Geçmiş sayfası sadece giriş yapanlara açık */}
        <Route
          path="/history"
          element={isAuthenticated ? <History /> : <Navigate to="/auth" />}
        />

        {/* Giriş/Kayıt Sayfası. Zaten giriş yaptıysa ana sayfaya geri at. */}
        <Route
          path="/auth"
          element={!isAuthenticated ? <Auth /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
