import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/footer/footer.jsx";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/basket">Basket</Link>
      </nav>

      <main>
        <Routes>
          <Route
            path="/"
            element={<h1>Home</h1>}
          />
          <Route
            path="/products"
            element={<h1>Products</h1>}
          />
          <Route
            path="/basket"
            element={<h1>Basket</h1>}
          />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
