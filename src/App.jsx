import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register from "./pages/register/Register";
import ProtectedPlanRoute from "./context/ProtectedPlanRoute";
import PricingPage from "./pages/plan/Plan";
import { Toaster } from "../components/ui/sonner";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      //once: true,
      offset: 100,
    });
  }, []);

  return (
    <BrowserRouter>
      <div className="overflow-x-auto h-full">
        <Routes>
          <Route
            path="/*"
            element={
              <>
                <Navbar />
                <Home />
              </>
            }
          />
          <Route path="/authentication" element={<Register />} />
          <Route
            path="/plans"
            element={
              <ProtectedPlanRoute>
                <PricingPage />
              </ProtectedPlanRoute>
            }
          />
        </Routes>
      </div>
      <Toaster position="top-center" richColors />
    </BrowserRouter>
  );
}

export default App;
