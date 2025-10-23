"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function Home() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

  return (
    <div>
      {/* "scroll held" */}
      <section ref={sectionRef} className="h-[200vh] relative">
        <div className="sticky top-0 h-screen">
          <motion.div style={{ opacity }} className="absolute inset-0">
            <Image
              src="/images/hero.jpg"
              alt="Hero image"
              fill
              className="object-cover object-center"
            />
          </motion.div>

          {/* Card */}
          <div
            className="absolute "
            style={{
              top: "60%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "25vw",
              aspectRatio: "4/4",
            }}
          >
            <div className="absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[25vw] aspect-[4/3] overflow-hidden border-2 border-white rounded-4xl">
              <Image
                src="/images/hero.jpg"
                alt="Hero image card"
                fill
                style={{
                  objectFit: "cover",
                  transform: "translate(0%, -39%) scale(4.03)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="h-[200vh] flex items-center justify-center text-4xl">
        <p>További tartalom...</p>
      </section>
    </div>
  );
}
