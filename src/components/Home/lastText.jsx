import gsap from "gsap";
import React, { use } from "react";
import {useRef, useEffect} from 'react';

const LastText = () => {
    const textRef=useRef(null)
    useEffect(()=>{
        gsap.fromTo(textRef.current,{
            y:100,
            opacity:0
        },
    {
        y:0,
        opacity:1,
        duration:1,
        stagger:{
            each:0.2,
            from:'end'
        }
    })
})
  return (
    <div>
      <div className="absolute bottom-6 left-22 overflow-hidden">
        <h1  className="font-[font2] text-[2.3vh] px-120 text-center uppercase">
        A learner in web and app development, passionate about crafting projects that inspire and leave a mark.
        </h1>
      </div>
    </div>
  );
};

export default LastText;
