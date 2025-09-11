import React from "react";
import Textcontext from "./Textcontext";
import Image from "./Image";
import LastText from "./lastText";

const Main = () => {
  return (
    <div className="w-full h-full bg-[#f7f7f7] flex flex-col  text-black relative ">
        <Textcontext/>
        <Image />
        <LastText />
    </div>
  );
};

export default Main;
