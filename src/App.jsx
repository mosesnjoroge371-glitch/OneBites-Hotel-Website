import React from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Amenities from "./components/Amenities.jsx";
import Dining from "./components/Dining.jsx";
import Rooms from "./components/Rooms.jsx";

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <Amenities />
      <Dining />
      <Rooms />
      <Footer />
    </>
  );
};

export default App;
