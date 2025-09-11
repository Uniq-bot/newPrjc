import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowRight } from "react-icons/fa";
import she from "../../assets/she.png";
import img1 from "../../assets/img2.jpg";

gsap.registerPlugin(ScrollTrigger);

const LifeStyle = () => {
  const lernRef = useRef(null);
  const philosophyRef = useRef(null);
  const lifeRef = useRef(null);

  useLayoutEffect(() => {
    const animateSpans = (ref, delay = 0) => {
      if (!ref.current) return;
      const spans = ref.current.querySelectorAll("span");
      gsap.set(spans, { display: "inline-block", yPercent: 100, opacity: 0 });
      gsap.to(spans, {
        yPercent: 0,
        opacity: 1,

        duration: 0.6,
        ease: "power4.out",
        stagger: 0.12,
        delay,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          scrub: true,
        },
      });
    };

    const ctx = gsap.context(() => {
      animateSpans(lernRef);
      animateSpans(philosophyRef, 1);
      animateSpans(lifeRef, 1.5);
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-[95%] py-20 bg-black border-t-2 border-gray-500 m-auto pt-20 font-[font4] text-2xl">
      {/* Heading */}
      <div className="text-[#AAAAAA]">
        <h1 className="font-[font4] text-[8.5vh] uppercase leading-[1.1] tracking-tight">
          It’s not just <br /> what we do – it’s how <br /> we think.
        </h1>
      </div>

      {/* Learning */}
      <p
        ref={lernRef}
        className="text-white text-center text-[20px] uppercase px-10 mt-10"
      >
        <span>Learning is part of my</span> <br />
        <span>lifestyle. As a newbie, I am constantly observing the</span>{" "}
        <span>world: I notice how</span> <br />
        <span>people interact with space, technology, objects.</span>
      </p>

      {/* Philosophy */}
      <div className="py-20">
        <p className="text-[#AAAAAA] font-bold flex gap-3 items-center justify-end text-[20px] uppercase pr-10">
          <FaArrowRight size={20} className="rotate-125" /> My Philosophy
        </p>

        <p
          ref={philosophyRef}
          className="text-white text-center text-[20px] uppercase pl-[40vw] mt-5"
        >
          <span>
            {" "}
            Clarity, purpose, and functionality guide me — in design and in
            life.
          </span>
          <span>
            {" "}
            I believe in conscious minimalism: leaving only what truly works and
          </span>
          <span>
            {" "}
            makes sense. I find beauty in simple interfaces with deeper meaning,
          </span>
          <span> and in simple moments that bring real pleasure.</span>{" "}
        </p>
      </div>

      {/* LifeStyle */}
      <div className="flex flex-col md:flex-row w-full h-auto gap-10">
        {/* Image */}
        <div className="w-full md:w-1/2 h-[400px]">
          <img
            src={img1}
            className="object-contain w-full h-full grayscale "
            alt="Lifestyle"
          />
        </div>

        {/* Text */}
        <div className="w-full md:w-1/2">
          <h1 className="text-[#AAAAAA] font-bold flex gap-3 items-center text-[20px] uppercase">
            My Lifestyle <FaArrowRight size={20} className="rotate-45" />
          </h1>

          <p
            ref={lifeRef}
            className="text-white text-center text-[20px] uppercase mt-5 px-5"
          >
            <span>I look for aesthetics everywhere: in</span>{" "}
            <span>the forms of nature, in the details of</span>{" "}
            <span>architecture, in the colors of city</span>{" "}
            <span>streets, and even in the simple things</span>{" "}
            <span>
              of everyday life. It’s not just a hobby — it's a way of seeing the
              world.
            </span>{" "}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LifeStyle;
