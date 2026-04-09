import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home"; // ⚠️ public না, src থেকে আনো
import Footer from "./Components/Footer";
import Anotherhome from "./Components/Anotherhome";
import FeatureWork from "./Components/FeatureWork";

function App() {
  return (
    <div>
      <Navbar />

      {/* Sections with ID */}
      <div id="home" className="pt-20">
        <Home />
      </div>

      <div id="services">
        <Anotherhome />
      </div>

      <div id="work">
        <FeatureWork />
      </div>

      <div id="insights">
        <Footer />
      </div>
    </div>
  );
}

export default App;
