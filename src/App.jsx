import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/utils/ScrollToTop";
import Navbar from "./components/layout/Navbar";
import CustomCursor from "./components/ui/CustomCursor";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import About from "./sections/About";

function App() {
  return (
    <BrowserRouter>

      {/* CUSTOM CURSOR */}
      <CustomCursor />
      <ScrollToTop />



      <main
        className="
        relative
        min-h-screen

        bg-[#020617]

        px-4
        py-6

        text-white

        md:px-10
        md:py-10
        "
      >

        {/* BACKGROUND GLOW */}
        <div
          className="
          pointer-events-none

          absolute
          left-[-200px]
          top-[-200px]

          h-[500px]
          w-[500px]

          rounded-full

          bg-blue-500/20

          blur-[180px]
          "
        />



        <div
          className="
          pointer-events-none

          absolute
          bottom-[-200px]
          right-[-200px]

          h-[500px]
          w-[500px]

          rounded-full

          bg-blue-400/10

          blur-[180px]
          "
        />



        {/* GLOBAL FLARE */}
        <img
          src="/images/flare.png"
          alt="flare"
          className="
          pointer-events-none

          absolute
          right-[-50px]
          top-[150px]

          z-0

          w-[1200px]

          scale-140

          animate-pulse

          opacity-65

          mix-blend-screen

          blur-[1px]
          "
        />



        {/* MAIN GLASS CONTAINER */}
        <div
          className="
          relative
          z-10

          rounded-[40px]

          border
          border-blue-400/20

          bg-white/[0.03]

          backdrop-blur-2xl

          shadow-[0_0_80px_rgba(59,130,246,0.15)]
          "
        >

          {/* NAVBAR */}
          <Navbar />



          {/* ROUTES */}
          <Routes>

            {/* HOME PAGE */}
            <Route
              path="/"
              element={<Home />}
            />



            {/* FULL GALLERY PAGE */}
            <Route
              path="/gallery"
              element={<Gallery />}
            />

          </Routes>

        </div>

      </main>

    </BrowserRouter>
  );
}

export default App;