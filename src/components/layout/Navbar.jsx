import { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  // ✅ Navbar hanya tampil di halaman Home
  if (location.pathname !== "/") return null;

  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const navRefs = useRef({});
  const ticking = useRef(false);

  const navItems = [
    { name: "HOME", id: "home" },
    { name: "PROJECTS", id: "projects" },
    { name: "ABOUT", id: "about" },
    { name: "CONTACT", id: "contact" },
  ];

  /* =========================
     SMOOTH SCROLL
  ========================= */
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    window.scrollTo({
      top: el.offsetTop - 90,
      behavior: "smooth",
    });
  };

  /* =========================
     SCROLL SPY
  ========================= */
  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const viewportMiddle = scrollY + window.innerHeight / 2;

        setScrolled(scrollY > 40);

        let current = "home";

        navItems.forEach((item) => {
          const section = document.getElementById(item.id);
          if (!section) return;

          const top = section.offsetTop;
          const bottom = top + section.offsetHeight;

          if (viewportMiddle >= top && viewportMiddle < bottom) {
            current = item.id;
          }
        });

        setActive(current);
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* =========================
     INDICATOR FOLLOW ACTIVE
  ========================= */
  useEffect(() => {
    const el = navRefs.current[active];
    if (!el) return;

    const update = () => {
      setIndicator({
        left: el.offsetLeft,
        width: el.offsetWidth,
      });
    };

    update();

    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, [active]);

  return (
    <div className="sticky top-6 z-[9999] flex justify-center pointer-events-none">
      <nav
        className={`
          relative pointer-events-auto
          hidden md:flex
          items-center gap-3
          px-1 py-1.5
          rounded-full border
          transition-all duration-500

          ${
            scrolled
              ? "border-blue-300/20 bg-[#081120]/80 backdrop-blur-2xl shadow-[0_0_50px_rgba(34,21,238,0.15)]"
              : "border-white/10 bg-white/[0.04] backdrop-blur-xl"
          }
        `}
      >
        {/* INDICATOR */}
        <div
          className="
            absolute top-1 bottom-1
            rounded-full
            bg-blue-400/10
            border border-blue-400/30
            transition-all duration-300 ease-out
          "
          style={{
            transform: `translateX(${indicator.left}px)`,
            width: indicator.width,
          }}
        />

        {navItems.map((item) => {
          const isActive = active === item.id;

          return (
            <button
              key={item.id}
              ref={(el) => (navRefs.current[item.id] = el)}
              onClick={() => scrollToSection(item.id)}
              className={`
                relative z-10
                px-5 py-2
                text-xs font-medium
                tracking-[0.22em]
                transition-colors duration-300

                ${
                  isActive
                    ? "text-blue-200"
                    : "text-white/55 hover:text-white"
                }
              `}
            >
              {item.name}
            </button>
          );
        })}
      </nav>
    </div>
  );
}