import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <div className="min-h-screen font-sans bg-white flex flex-col">
        <Header />

      
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
           
            <Route
              path="/about"
              element={
                <div className="p-20 text-center text-2xl font-bold">
                  Страница "Это мы"
                </div>
              }
            />
            <Route
              path="/why-us"
              element={
                <div className="p-20 text-center text-2xl font-bold">
                  Страница "Почему мы?"
                </div>
              }
            />
            <Route
              path="/reasons"
              element={
                <div className="p-20 text-center text-2xl font-bold">
                  Страница "А вот поэтому"
                </div>
              }
            />
            <Route
              path="/contacts"
              element={
                <div className="p-20 text-center text-2xl font-bold">
                  Страница "Контакты"
                </div>
              }
            />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
