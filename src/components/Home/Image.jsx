import React, { useEffect, useRef } from "react";
import she from "../../assets/she.png";
import gsap from "gsap";
const Image = () => {
  const dotsRef=useRef([])


    useEffect(() => {
    // Animate each dot
    gsap.to(dotsRef.current, {
      opacity: 1,
      yoyo: true,
      repeat: -1,
      duration: 0.5,
      stagger: 0.2, // each dot animates with a delay
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div className="w-150 h-65 bg-[#d7d6d653] flex justify-between relative top-[50vh] left-1/3 ">
      <div className="h1s whitespace-nowrap leading-9 tracking-[-2px] font-bold  w-[50%] h-full flex flex-col justify-end items-start space-y-3 pl-5 font-[font2] text-[2vw] ">
        <h1>/Web Dev</h1>
        <h1>/React Native</h1>
        <h1>/GSAP</h1>
        <h1>/To Be Cont<span ref={(el) => (dotsRef.current[0] = el)} className="opacity-0">.</span>
      <span ref={(el) => (dotsRef.current[1] = el)} className="opacity-0">.</span>
      <span ref={(el) => (dotsRef.current[2] = el)} className="opacity-0">.</span></h1>
      </div>
      <div  className="w-[50%]   h-95 flex relative ">
        <img
          className="grayscale object-cover w-full h-full hover:grayscale-0  transition-all absolute bottom-[15.45vh] "
          src={she}
          alt=""
        />
      </div>
    </div>
  );
};

export default Image;
