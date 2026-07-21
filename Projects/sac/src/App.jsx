import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home/Home";
import BeginSpiritualJourney from "./pages/SpiritualJourney/SpiritualJourney";
import Statues from "./pages/Statues/Statues";
import Process from "./pages/Process/Process";
import Gallery from "./pages/Gallery/Gallery";
import Contact from "./pages/Contact/Contact";


function App() {
  return (
    <Router>
      <ScrollToTop />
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
