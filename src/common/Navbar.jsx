import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const menus = ["Home", "About", "Services", "Contact"];
  return (
    <div>
      <div className="w-full h-20 flex justify-center  items-center px-5 fixed top-0 left-0 z-20 "> 
        <div className="absolute left-5 text-[#8b8a8ab0] flex flex-col font-[font3] text-[3vw] leading-7 tracking-[-3.5px] hover:cursor-pointer"
  onClick={() => navigate("/")}>
          <span>Bigyaan</span> <span>Prajapati</span>
        </div>
        <div className=" flex  items-center w-fit justify-between backdrop-blur-3xl bg-[#474646d0] rounded-full">
          <ul className="w-full justify-between px-5 flex space-x-6 text-white p-2">
            {menus.map((menu) => (
              <li
                key={menu}
                className="cursor-pointer hover:text-gray-300 font-[font4] uppercase "
                onClick={() => navigate(menu === "Home" ? "/" : `/${menu.toLowerCase()}`)}
              >
                {`[${menu}]`}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
