import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import she from "../assets/she.png";
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);
  const forMeRef = useRef(null);
  const additionalRef = useRef(null);
  const imgRed = useRef(null);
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
            toggleActions: "play none none none",
            scrub: true,
          },
        }
)}}, []
      );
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
        start: "top 100%",
        toggleActions: "play none none none", // play once only
      },
    });
  }
}, []);


  // Animate "About Me" letters
  useEffect(() => {
    const element = aboutRef.current;
    const text = element.textContent;

    element.innerHTML = text
      .split("")
      .map((char) => `<span className="inline-block opacity-0">${char}</span>`)
      .join("");

    gsap.fromTo(
      element.querySelectorAll("span"),
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power4.out",
        stagger: 0.05,
      }
    );
  }, []);

  // Animate additionalRef section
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

  // Animate "for me" section on scroll
  useEffect(() => {
    if (forMeRef.current) {
      const spans = forMeRef.current.querySelectorAll("span");
      gsap.fromTo(
        spans,
        { y: -100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power4.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: forMeRef.current,
            start: "top 35%",
            toggleActions: "play none none none",
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div className="w-full h-[60vh] bg-white text-black flex justify-center items-center overflow-hidden">
        <h1
          ref={aboutRef}
          className="font-[font1] flex items-center text-[30vh] h-[22vh] px-[10px] tracking-[-1rem] overflow-hidden"
        >
          About Me
        </h1>
      </div>

      {/* "For Me" Section */}
      <div className="main w-full h-[100vh] bg-[#111] text-white">
        <div className="w-full h-20 flex justify-between items-center font-[font3] uppercase px-3.5">
          <div>
            <h1 className="text-5xl">01</h1>
          </div>
          <div className="w-170">
            <p className="text-2xl font-[font4]">for me</p>
          </div>
          <div>
            <h1 className="text-4xl">DSGN/WEB</h1>
          </div>
        </div>

        <div className="w-full h-[80vh] flex justify-end relative items-center px-10 text-[17vh] font-[font3] uppercase">
          <h1
            ref={forMeRef}
            className="text-left leading-[0.8em] absolute right-20 bottom-10 font-[900]"
          >
            <span className="overflow-hidden">Design</span> <br />
            <span className="text-slate-400 overflow-hidden">
              <span className="overflow-hidden whitespace-nowrap">
                is not just
              </span>{" "}
              <br />
              <span className="overflow-hidden">Decoration, But</span>
            </span>
            <br />
            <span className="overflow-hidden">A tool for influence</span> <br />
            <span className="overflow-hidden">and growth</span>
          </h1>
        </div>
      </div>

      {/* Additional Content Section */}
      <div>
        <div
          ref={additionalRef}
          className="w-full  h-[100vh] bg-black text-white relative  "
        >
          <div className="absolute top-10 left-1/4  flex justify-center flex-col items-center gap-20">
            <div
            className="w-150 flex flex-col  text-white h-65 top-20 left-20 overflow-hidden">
            <img
              ref={imgRed}
              className="w-full h-full object-contain grayscale "
              src={she}
              alt=""
            />
          </div>
          <div ref={textAboutRef} className="flex flex-col gap-2 text-center">
            <div className="text overflow-hidden text-[1.5em] font-[font4] uppercase ">
              <h1>Hello</h1>
            </div>
            <div className="text overflow-hidden text-[1.5em] font-[font4] uppercase ">
            <h1>I'm Bigyaan Prajapati</h1>
            </div>
            <div className="overflow-hidden">
            <h1 className="text text-[1.2em] text-center px-60 font-[font4] uppercase leading-[1.2em] mt-10">
              A passionate designer and developer dedicated to crafting
              exceptional digital experiences. With a keen eye for detail and a
              commitment to innovation, I strive to bring ideas to life through
              thoughtful design and seamless functionality.
            </h1>
            </div>
          </div>
          </div>
        </div>
      </div>
      <div className="w-full h-screen bg-white text-black flex justify-center items-center font-[font4] text-2xl">
        

      </div>
    </div>
  );
};

export default About;
