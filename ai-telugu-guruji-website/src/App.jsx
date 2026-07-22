
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Background from "./components/Background";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Videos from "./pages/Videos";
import Prompts from "./pages/Prompts";
import Downloads from "./pages/Downloads";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Background />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/prompts" element={<Prompts />} />
        <Route path="/downloads" element={<Downloads />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;