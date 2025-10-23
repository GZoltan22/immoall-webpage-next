"use client";

import Image from "next/image";
import FindYourStory from "../components/button/FindYourStory";

export default function Home() {
  return (
    <div className="@container mt-25 flex flex-col items-center">
      <section>
        <div className="flex flex-col md:flex-row gap-10  columns-2">
          <article className="prose  lg:prose-3xl">
            <h1 className="text-7xl ">
              When we were kids, cars were more than machines, they were
              <span className="text-primary"> dreams on wheels.</span>
              {/* Gyerekként az autók nem járművek voltak, álmok négy keréken.{" "}
              <span className="text-primary">
                Mi pedig eggyre nagyobbról álmodtunk.
              </span> */}
            </h1>
            <div
              className="w-[450px]"
              // className="w-[200px]"
            >
              <FindYourStory />
            </div>
          </article>
          <div className="relative border-18 border-b-55  rotate-1 rounded-md border-white w-[550px] h-[550px]">
            <Image
              src="/images/child_car.jpg"
              alt="Child Car"
              // width={1800}
              // height={500}
              fill
              className="object-cover h-full w-full object-center"
            />
            <p className="absolute bottom-[-50px]  font-semibold  left-0 z-10 text-xl ">
              Immo<span className="text-primary">all</span>
            </p>
            <p className="absolute bottom-[-50px] right-0 z-10 font-hero text-2xl ">
              My first car
            </p>
          </div>
        </div>
      </section>

      <section className="h-[200vh] flex items-center justify-center text-4xl">
        <p>További tartalom...</p>
      </section>
    </div>
  );
}
