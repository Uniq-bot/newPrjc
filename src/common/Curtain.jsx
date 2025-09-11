import gsap from "gsap";
import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const Curtain = () => {
  const panelsRef = useRef([]);
  const location = useLocation();

  useEffect(() => {
    const tl = gsap.timeline();

    // reset panels before playing
    tl.set(panelsRef.current, { y: 0,  });

    panelsRef.current.forEach((panel, i) => {
      tl.to(
        panel,
        {
          y: i % 2 === 0 ? "-100%" : "100%", // odd up, even down
          duration: 1.2,
          ease: "power4.inOut",
        },
        0 // all start together
      );
    });
  }, [location]);

  return (
    <div className="h-screen w-full flex fixed top-0 left-0 z-[9999] pointer-events-none">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (panelsRef.current[i] = el)}
          className={`w-1/8 h-full ${
            i % 2 === 0 ? "bg-[#111]" : "bg-gray-100"
          }`}
        ></div>
      ))}
    </div>
  );
};

export default Curtain;
