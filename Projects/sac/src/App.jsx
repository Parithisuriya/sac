import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home"; // Import your welcome screen here
import BeginSpiritualJourney from "./pages/SpiritualJourney";
import Statues from "./pages/Statues";
import Process from "./pages/Process";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} /> {/* Home page */}
        <Route path="/spiritual-journey" element={<BeginSpiritualJourney />} />
        <Route path="/statues" element={<Statues />} /> 
        <Route path="/process" element={<Process />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
