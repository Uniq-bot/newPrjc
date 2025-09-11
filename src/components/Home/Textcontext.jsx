import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const Textcontext = () => {
  const mainHeadingRef = useRef(null);
  const city=['Nepal', 'Bhaktapur']
  const cityRef=useRef(null);
  const cityetter=cityRef.current

  useEffect(() => {
    const element = mainHeadingRef.current;
    const text = element.textContent; // get original text
    // cityetter.innerHTML=city[0]


    // clear original text
    element.textContent = "";

    // wrap each letter in span
    const letters = text.split("");
    letters.forEach((letter) => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.className = "inline-block opacity-0"; // Tailwind style
      element.appendChild(span);
    });

    // Animate each span
    gsap.fromTo(
      element.querySelectorAll("span"),
      {
        y: "-100%",
        opacity: 0,
      },
      {
        y: "0%",
        opacity: 1,
        duration: 0.8,
        ease: "power4.out",
        stagger: {
          each: 0.05,
          from: "center",
        }, 
      }
    );
  }, []);

  return (
    <div>
      <div className="headings w-full h-70 flex flex-col items-center space-y-3 absolute top-[6vw] z-10 px-5">
        {/* overflow wrapper */}
        <div className="overflow-hidden w-full">
          <h1
            ref={mainHeadingRef}
            className="text-[14.5vw] font-[font3] tracking-[-10px] uppercase"
          >
            Creative Portfolio
          </h1>
        </div>

        <p className="w-full h-fit uppercase font-[font2] flex justify-end gap-20 absolute bottom-0 pr-[2.5em]">
          <span className="tracking-[18px] font-bold text-[#000000] font-[font2]">
            Based
          </span>
          <span className="tracking-[20px]">In</span>
          <span ref={cityRef} className="tracking-[10px] inline-block w-[150px]">{city[1]}</span>
        </p>
      </div>
    </div>
  );
};

export default Textcontext;
