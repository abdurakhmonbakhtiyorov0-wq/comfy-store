import React from "react";

function About() {
  return (
    <div>
      <div className="flex flex-col justify-center items-center py-20!">
        <div className="flex items-center gap-5">
          <h1 className="text-6xl text-	info-content font-bold leading-none tracking-tight ">
            We love{" "}
          </h1>
          <div className="bg-primary w-43 h-18 rounded-2xl py-4! px-6!">
            <span className="stat-title text-primary-content text-4xl font-bold tracking-widest">
              {" "}
              comfy
            </span>
          </div>
        </div>
        <p className="max-w-2xl mt-6! text-	info-content text-lg leading-8 mx-auto!">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore quae
          quam blanditiis vitae, dolor non eveniet ipsum voluptatibus, quia
          optio aut! Perferendis ipsa cumque ipsam nostrum reprehenderit ad illo
          sed officiis ea tempore! Similique eos minima sit porro, ratione
          aspernatur!
        </p>
      </div>
    </div>
  );
}

export default About;
