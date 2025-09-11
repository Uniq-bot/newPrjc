import React, { useRef, useEffect } from "react";
import she from "../../assets/she.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowRight } from "react-icons/fa"; // using react-icons

gsap.registerPlugin(ScrollTrigger);

const AdditionalContent = () => {
  const imgRed = useRef(null);
  const additionalRef = useRef(null);
  const textAboutRef = useRef(null);

  useEffect(() => {
    if (textAboutRef.current) {
      const spans = textAboutRef.current.querySelectorAll("h1");
      gsap.from(
        spans,

        {
          y: 100,
          opacity: 0,
          duration: 0.8,
          ease: "power4.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: textAboutRef.current,
            start: "top 80%",
            scrub: true,
          },
        }
      );
    }
  }, []);
  // Animate image in additionalRef section
  useEffect(() => {
    if (imgRed.current) {
      gsap.from(imgRed.current, {
        y: 120,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: imgRed.current,
          start: "top 60%",
          scrub: true,
        },
      });
    }
  }, []);
  useEffect(() => {
    if (additionalRef.current) {
      gsap.fromTo(
        additionalRef.current,
        { y: "-100%" },
        {
          y: "0%",
          duration: 1,
          scrollTrigger: {
            trigger: additionalRef.current,
            start: "top 60%",
            // toggleActions: "play none none none",
            scrub: true,
          },
        }
      );
    }
  }, []);
const arrRef = useRef(null);

const handleChange = () => {
  const arrow = arrRef.current;
  if (!arrow) return;

  gsap.to(arrow, {
    rotate: 0, // rotate to 0deg
    duration: 0.4,
    ease: "power2.out",
  });
};

  const handleEnter = () => {
  gsap.to(arrRef.current, { rotate: 360, duration: 0.4, ease: "power2.out" });
};

const handleLeave = () => {
  gsap.to(arrRef.current, { rotate: 45, duration: 0.4, ease: "power2.out" });
};

  return (
    <div>
      <div>
        <div
          ref={additionalRef}
          className="w-full  h-[100vh] bg-black text-white relative  "
        >
          <div className="absolute top-10 left-1/5  flex justify-center flex-col items-start gap-20">
            <div className="w-150 flex flex-col  text-white h-65 top-20 left-20 overflow-hidden">
              <img
                ref={imgRed}
                className="w-full h-full object-contain grayscale "
                src={she}
                alt=""
              />
            </div>
            <div ref={textAboutRef} className="flex flex-col gap-2 text-left">
              <div className="text overflow-hidden text-[1.5em] font-[font4] uppercase ">
                <h1>Hello</h1>
              </div>
              <div className="text overflow-hidden text-[1.5em] font-[font4] uppercase ">
                <h1
                  onMouseEnter={handleEnter}
                  onMouseLeave={handleLeave}
                  className="name w-fit flex items-center gap-5"
                >
                  I'm Bigyaan Prajapati
                  <FaArrowRight
                    ref={arrRef}
                    size={20}
                    className="arrow font-[100]"
                  />
                </h1>
              </div>
              <div className="overflow-hidden">
                <h1 className="text text-[1.2em] text-center pr-100  font-[font4] uppercase leading-[1.2em] mt-10">
                  A passionate designer and developer dedicated to crafting
                  exceptional digital experiences. With a keen eye for detail
                  and a commitment to innovation, I strive to bring ideas to
                  life through thoughtful design and seamless functionality.
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdditionalContent;
