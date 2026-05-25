// src/App.js
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { SiteDataProvider } from "./Pages/context/SiteDataContext";
import Home from "./Pages/Home";
import Admin from "./Pages/admin/Admin";
import Serviços from "./Pages/Serviços";
import ServicoDetalhes from "./Pages/ServicoDetalhes";
import Candidatar from "./Pages/Detalhes/Candidatar";
import Sobre from "./Pages/Sobre";
import Contacto from "./Pages/Contacto";
import Navbar from "./Layout/NavBar";
import Footer from "./Layout/Footer";
import "./App.css";
import Recrutamento from "./Pages/Recrutamento";
import Portifolio from "./Pages/Portfolio";
import Login from "./Layout/Login";
import Registro from "./Layout/Registro";

function Layout() {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/registro" ||
    location.pathname.startsWith("/admin");

  return (
    <SiteDataProvider>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/*" element={<Admin />} />
        <Route path="/servicos" element={<Serviços />} />
        <Route path="/servico/:id" element={<ServicoDetalhes />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/recrutamento" element={<Recrutamento />} />
        <Route path="/portfolio" element={<Portifolio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/candidatar" element={<Candidatar />} />
      </Routes>
      {!hideNavbar && <Footer />}
    </SiteDataProvider>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;