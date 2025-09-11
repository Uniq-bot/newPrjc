import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import she from "../assets/she.png";
import AdditionalContent from "../components/About/AdditionalContent";
import LifeStyle from "../components/About/LifeStyle";
import { useNavigate } from "react-router-dom";
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);
  const forMeRef = useRef(null);
const navigate=useNavigate()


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
        delay:0.5,
        duration: 0.8,
        ease: "power4.out",
        stagger: 0.05,
       
      }
    );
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
      <AdditionalContent   />
      <LifeStyle />
      <div className="w-full h-100 bg-white flex items-center justify-center">
              <h1 onClick={()=>navigate('/contact')} className="font-[font3] text-[30vh] hover:border-b-10 border-amber-200 leading-none transition-all">Lets Connect</h1>
      </div>
    
    </div>
  );
};

export default About;
