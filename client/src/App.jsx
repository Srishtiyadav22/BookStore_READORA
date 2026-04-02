import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup/Signup";
import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
function App() {
  return (
    <BrowserRouter>
      <Navbar />

     <Routes>
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<h2>Page Not Found</h2>} />
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="*" element={<h2>Page Not Found</h2>} />
</Routes>
    </BrowserRouter>
  );
}

export default App;