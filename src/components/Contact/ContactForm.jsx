import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import React, { useEffect, useRef, useState } from "react";
import { FaArrowRight } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const ContactForm = () => {
  const formRef = useRef(null);
  const wrapperRef = useRef(null); // wrapper to hide overflow

  useEffect(() => {
    if (!formRef.current) return;

    gsap.fromTo(
      formRef.current,
      { y: 100, opacity: 0 }, // start below
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: wrapperRef.current, // wrapper triggers animation
          start: "top 70%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);6.5

  // form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleClick = (value) => setBudget(value);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, phone, email, message, budget });
    setName(""); setPhone(""); setEmail(""); setMessage(""); setBudget("");
    setSubmitted(true);
  };

  return (
    <div
       ref={wrapperRef}
      className="w-full h-screen flex justify-center items-center overflow-hidden bg-white px-4"
    >
      <div ref={formRef} className="w-full max-w-2xl">
        {submitted ? (
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold">Thank you for your submission!</h2>
            <p className="text-gray-600">I’ll get back to you as soon as possible.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-10 py-2 border-b-2 border-black"
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <form
   
        
            onSubmit={handleSubmit}
            className="flex flex-col space-y-8 items-center font-mono uppercase text-sm tracking-wide"
          >
            <input
              type="text"
              placeholder="YOUR NAME*"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border-b placeholder:text-xl font-[font4]  border-black focus:outline-none py-2"
            />
            <input
              type="tel"
              placeholder="PHONE*"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full border-b placeholder:text-xl font-[font4]  border-black focus:outline-none py-2"
            />
            <input
              type="email"
              placeholder="YOUR EMAIL*"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border-b placeholder:text-xl font-[font4]  border-black focus:outline-none py-2"
            />
            <textarea
              rows="3"
              placeholder="HOW CAN I HELP YOU"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full border-b border-black placeholder:text-xl  font-[font4] focus:outline-none py-2 resize-none"
            ></textarea>
            <div className="w-full">
              <label className="block text-xl font-[font4] mb-4">Project Budget (USD)</label>
              <div className="flex space-x-8">
                {["1K-5K", "5K-10K", "More"].map((value) => (
                  <span
                    key={value}
                    onClick={() => handleClick(value)}
                    className={`cursor-pointer font-bold ${
                      budget === value ? "text-red-500 underline" : ""
                    }`}
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 flex items-center space-x-2 border-b-2 border-black pb-1 hover:translate-x-1 transition"
            >
              <span className="font-bold text-lg">Discuss The Project</span>
              <FaArrowRight />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactForm;
