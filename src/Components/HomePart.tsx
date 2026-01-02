import Image from "next/image";
import React from "react";

const HomePart = () => {
  return (
    <section className="relative h-[100vb] w-full">
      <Image
        src={`/Image/Villa4.jpg`}
        alt="Home"
        fill
        className="object-cover"
      />
    </section>
  );
};

export default HomePart;
