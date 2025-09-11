import gsap from "gsap";
import React, { useEffect, useRef } from "react";
import ServicesComponent from "../components/Services/ServicesComponent";

const Services = () => {
  const headingRef = useRef(null);
  const contref = useRef(null);

  // Animate DSGN/2 letters up and down
  useEffect(() => {
    const element = contref.current;
    if (!element) return;

    const letters = element.textContent.split("");
    element.textContent = ""; // clear original text

    letters.forEach((letter) => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.className = "inline-block mx-[2px]";
      element.appendChild(span);
    });

    gsap.to(element.querySelectorAll("span"), {
      y: 50,       // move each letter up 20px
      duration: 1,
      repeat: -1,  // infinite loop
      yoyo: true,  // come back down
      ease: "power1.inOut",
      repeatDelay:0.1,
      stagger: {
        each: 0.2,
        from: "end"  
      }, // stagger each letter
    });
  }, []);

  // Staggered Services heading animation
  useEffect(() => {
    const element = headingRef.current;
    if (!element) return;

    const textContent = element.textContent;
    element.textContent = "";

    textContent.split("").forEach((letter) => {
      const wrapper = document.createElement("span");
      const inner = document.createElement("span");
      inner.textContent = letter;
      inner.className = "inline-block translate-y-full"; // start hidden below
      wrapper.appendChild(inner);
      element.appendChild(wrapper);
    });

    gsap.to(element.querySelectorAll("span span"), {
      y: "0%",
      opacity: 1,
      delay:0.5,
      duration: 0.8,
      ease: "power4.out",
      stagger: { each: 0.05, from: "center" },
    });
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden">
      <div className="w-full bg-white h-100 flex leading-none justify-between px-20 items-center">
        <h1
          ref={headingRef}
          className="text-black overflow-hidden tracking-[-5px] text-[20vh] font-[font1]"
        >
          Services
        </h1>
        <div className=" overflow-hidden">
          <h1
            ref={contref}
            className="text-black text-[5vh] font-[font1]"
          >
            DSGN/2
          </h1>
        </div>
      </div>
      <ServicesComponent />
    </div>
  );
};

export default Services;
