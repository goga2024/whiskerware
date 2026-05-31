"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React from "react";

export function Cta32() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2 badge-alt alternate logo-alt">
      <div className="container flex flex-col items-center">
        <div className="mb-12 text-center md:mb-18 lg:mb-20">
          <div className="mx-auto w-full max-w-lg">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">Stay in the loop</h2>
            <p className="text-medium">
              Get updates on new designs and exclusive offers for subscribers
            </p>
            <div className="mx-auto mt-6 w-full max-w-sm md:mt-8">
              <form className="mb-4 grid max-w-sm grid-cols-1 gap-y-3 sm:grid-cols-[1fr_max-content] sm:gap-4">
                <Input id="email" type="email" placeholder="Enter your email" />
                <Button
                  title="Subscribe"
                  size="sm"
                  className="items-center justify-center px-6 py-3"
                >
                  Subscribe
                </Button>
              </form>
              <p className="text-tiny">
                By subscribing you agree to our terms and privacy policy
              </p>
            </div>
          </div>
        </div>
        <div className="w-full">
          <img
            src="https://d1p38huyj6upaa.cloudfront.net/default-25.jpg"
            className="size-full rounded-image object-cover"
            alt="Relume placeholder image"
          />
        </div>
      </div>
    </section>
  );
}
