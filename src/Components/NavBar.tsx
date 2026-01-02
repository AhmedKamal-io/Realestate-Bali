import React from "react";
import Image from "next/image";

const NavBar = () => {
  return (
    <nav className=" flex justify-between items-center p-4 px-12 fixed top-2 w-[95%] z-100">
      <div className="Flexy gap-4">
        <Image
          src="/Image/logo-removebg-preview.png"
          alt="logo"
          width={50}
          height={50}
        />
        <h1 className="text-4xl text-Blacky">
          Bali
          <span className="font-extralight tracking-widest">Villa</span>
        </h1>
      </div>
      <div className="Flexy gap-7 text-2xl">
        <a href="#" className="">
          Home
        </a>
        <a href="#" className="">
          villa
        </a>
        <a href="#" className="">
          lands{" "}
        </a>
        <a href="#" className="">
          about
        </a>
      </div>
      <button className="bg-Blacky GlueSecound text-Whitey text-xl Bigshadow px-6 py-2 rounded-lg">
        contact
      </button>
    </nav>
  );
};

export default NavBar;
