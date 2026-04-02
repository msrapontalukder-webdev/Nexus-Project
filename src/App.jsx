import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

import Navbar from "./Components/Navbar";
import Home from "../public/Home";
import Footer from "./Components/Footer";
import Anotherhome from "./Components/Anotherhome";
import FeatureWork from "./Components/FeatureWork";
function App() {
  return (
    <div>
      <Navbar></Navbar>
      <Home></Home>
      <Anotherhome></Anotherhome>
      <FeatureWork></FeatureWork>
      <Footer></Footer>
    </div>
  );
}
export default App;
