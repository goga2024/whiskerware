"use client";

import { Button } from "@/components/ui/button";
import { motion, useScroll } from "motion/react";
import React, { useRef } from "react";

const useRelume = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["20% start", "end end"],
  });
  const opacityContent = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const opacityOverlay = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [3.2, 1]);

  return {
    opacityContent,
    opacityOverlay,
    scale,
    sectionRef,
  };
};

export function Header83() {
  const useActive = useRelume();
  return (
    <section
      ref={useActive.sectionRef}
      className="relative h-[300vh] scheme-1 badge-alt"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          className="flex h-full items-center justify-center"
          style={{ opacity: useActive.opacityContent }}
        >
          <div className="px-[5%] py-16 md:py-24 lg:py-28">
            <div className="relative z-10 mx-auto max-w-lg text-center">
              <h1 className="text-h1 mb-5 font-bold text-white md:mb-6">
                Cats deserve better bowls
              </h1>
              <p className="text-medium text-white">
                Watch your cat eat with grace and comfort. Whiskerware bowls are
                designed for the way cats naturally feed, with ergonomic curves
                and a stable base that won't slip.
              </p>
              <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
                <Button title="Shop" variant="alternate">
                  Shop
                </Button>
                <Button title="Learn" variant="secondary-alt">
                  Learn
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
        <div className="absolute inset-0 z-0">
          <motion.div
            className="bg-neutral-darkest/50 absolute inset-0 z-10"
            style={{ opacity: useActive.opacityOverlay }}
          />
          <motion.div
            style={{ scale: useActive.scale }}
            className="grid size-full auto-cols-fr grid-cols-1 gap-x-4 gap-y-4 md:grid-cols-3"
          >
            <div className="relative hidden md:block">
              <img
                src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/f95d79bd-4f5a-40ad-9acb-d22d88c61701/2560?exp=1780790400&sig=f75401e25982591f624c8d02a8f0beae97bae9d38b095145b99b156aac89ca33"
                alt="Relume placeholder image 1"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="relative">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-47.jpg"
                alt="Relume placeholder image 2"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="relative hidden md:block">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-3.jpg"
                alt="Relume placeholder image 3"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="relative hidden md:block">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-35.jpg"
                alt="Relume placeholder image 4"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="relative">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-42.jpg"
                alt="Relume placeholder image 5"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="relative hidden md:block">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-9.jpg"
                alt="Relume placeholder image 6"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="relative hidden md:block">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-23.jpg"
                alt="Relume placeholder image 7"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="relative">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-21.jpg"
                alt="Relume placeholder image 8"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="relative hidden md:block">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-15.jpg"
                alt="Relume placeholder image 9"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
