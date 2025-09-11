import React, { useLayoutEffect, useRef } from "react";
import ContactForm from "../components/Contact/ContactForm";
import gsap from "gsap";

const Contact = () => {
  const h1Ref = useRef(null);
  const Pref = useRef(null);

  useLayoutEffect(() => {
    if (!h1Ref.current || !Pref.current) return;

    const splitText = (element) => {
      const text = element.textContent;
      element.innerHTML = "";
      text.split("").forEach((char) => {
        const span = document.createElement("span");
        span.innerText = char === " " ? "\u00A0" : char;
        span.style.display = "inline-block"; // ✅ required for y animation
        element.appendChild(span);
      });
      return element.querySelectorAll("span");
    };

    const h1Spans = splitText(h1Ref.current);
    const pSpans = splitText(Pref.current);

    // Animate GREAT DESIGN (from above)
    gsap.fromTo(
      h1Spans,
      { y: -100, opacity: 0, rotate: 20 }, // ✅ start above
      {
        y: 0,
        opacity: 1,
        rotate: 0,
        duration: 1,
        stagger: {
          each: 0.05,
          from: "center",
        },
        ease: "power4.out",
        delay: 0.5,
      }
    );

    // Animate Great Collaboration (from below for variation)
    gsap.fromTo(
      pSpans,
      { y: 100, opacity: 0, rotate: -20 },
      {
        y: 0,
        opacity: 1,
        rotate: 0,
        duration: 1,
        stagger: {
          each: 0.05,
          from: "center",
        },
        ease: "power4.out",
        delay: 1.2,
      }
    );
  }, []);

  return (
    <div>
      <div className="w-screen min-h-screen bg-white">
        <div className="upper uppercase flex flex-col items-center w-full h-150 justify-center ">
          <div className="font-[font3] text-3xl text-center tracking-[-1px] leading-none">
            <h1>Let's Start The Conversation</h1>
          </div>
          <div className="font-[font1] text-[17vh] text-center tracking-[-6px] leading-none overflow-hidden">
            <h1 ref={h1Ref}>GREAT DESIGN</h1>
          </div>
          <div className="font-[font3] text-1.5xl text-center tracking-[20px] leading-none">
            <p>Starts With</p>
          </div>
          <div className="font-[font1] text-[17vh] text-center tracking-[-6px] leading-none overflow-hidden">
            <h1 ref={Pref}>Great Collaboration</h1>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
};

export default Contact;
