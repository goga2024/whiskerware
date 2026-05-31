"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout237() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2 badge-alt alternate logo-alt">
      <div className="container">
        <div className="flex flex-col items-center">
          <div className="mb-12 w-full max-w-lg text-center md:mb-18 lg:mb-20">
            <p className="mb-3 font-semibold md:mb-4">Built right</p>
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              What makes Whiskerware different
            </h2>
            <p className="text-medium">
              Every bowl is engineered with your cat's health in mind. We've
              eliminated the guesswork and built something that works.
            </p>
          </div>
          <div className="grid grid-cols-1 items-start justify-center gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:gap-x-12">
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/shapes.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Ergonomic design
              </h3>
              <p>
                The curved shape reduces strain on your cat's neck and spine
                during feeding.
              </p>
            </div>
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/floor.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">Anti-skid base</h3>
              <p>
                Stays in place on any floor, no sliding or shifting during
                meals.
              </p>
            </div>
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/dishwasher.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Dishwasher safe
              </h3>
              <p>
                Easy to clean and maintain without any special care required.
              </p>
            </div>
          </div>
          <div className="mt-12 flex items-center gap-4 md:mt-18 lg:mt-20">
            <Button variant="secondary">Explore</Button>
            <Button
              iconRight={<ChevronRight className="text-scheme-text" />}
              variant="link"
              size="link"
            >
              Arrow
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
