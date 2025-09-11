import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";

const ServicesComponent = () => {
  const services = [
    {
      id: "001",
      title: "REACT",
      details: [
        "Component-based UI",
        "Hooks & State Management",
        "Virtual DOM",
        "Fast Rendering",
        "Reusable Components",
      ],
    },
    {
      id: "002",
      title: "REACT NATIVE",
      details: [
        "Cross-platform Apps",
        "Native Performance",
        "Hot Reloading",
        "Access to Native APIs",
        "Reusable Codebase",
      ],
    },
    {
      id: "003",
      title: "GSAP",
      details: [
        "High-performance Animations",
        "Timeline Control",
        "SVG & CSS Animation",
        "Scroll-based Effects",
        "Plugin Ecosystem",
      ],
    },
  ];

  const [hovered, setHovered] = useState(null);
  const detailsRefs = useRef([]);

  useEffect(() => {
    if (hovered !== null && detailsRefs.current[hovered]) {
      gsap.fromTo(
        detailsRefs.current[hovered].children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.07,
          ease: "power3.out",
        }
      );
    }
  }, [hovered]);

  return (
    <div>
      <div className="w-full h-100 bg-white">
        <div className="flex w-[80vw] m-auto h-full">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="bg-white border border-gray-300 p-6 flex flex-col transition-all duration-500 ease-in-out
                         flex-1 hover:flex-[2] cursor-pointer group overflow-hidden relative"
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Service ID */}
              <div className="text-sm font-mono mb-4 transition-opacity duration-300">
                {service.id}
              </div>

              {/* Service Title */}
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-black leading-none duration-300">
                {service.title}
              </h3>

              {/* Service Details on Hover */}
              {hovered === idx && (
                <ul
                  ref={el => (detailsRefs.current[idx] = el)}
                  className="absolute left-0 top-0 w-full h-full flex flex-col justify-center items-center z-10 transition-all duration-500"
                >
                  {service.details.map((item, i) => (
                    <li key={i} className="text-black text-lg py-1 opacity-0">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesComponent;