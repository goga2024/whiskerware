"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Product10() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2 badge-alt alternate logo-alt">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto max-w-lg text-center">
            <h4 className="font-semibold">Selection</h4>
            <h1 className="mt-3 text-h2 font-bold md:mt-4">Bowls</h1>
            <p className="mt-5 text-medium md:mt-6">
              Each bowl is crafted with care and precision
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 justify-items-start gap-x-5 gap-y-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:grid-cols-3 lg:gap-x-12">
          <div>
            <a href="#" className="mb-3 block aspect-[5/6] md:mb-4">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-38.jpg"
                alt="Relume placeholder image"
                className="size-full rounded-image object-cover"
              />
            </a>
            <a href="#" className="flex flex-col text-center text-medium">
              <div className="mb-2">
                <p className="font-semibold">Classic ceramic</p>
                <p className="text-small">White</p>
              </div>
              <p className="text-large font-semibold">$45</p>
            </a>
            <Button
              variant="secondary"
              size="sm"
              title="Add to cart"
              className="mt-3 w-full md:mt-4"
            >
              Add to cart
            </Button>
          </div>
          <div>
            <a href="#" className="mb-3 block aspect-[5/6] md:mb-4">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-8.jpg"
                alt="Relume placeholder image"
                className="size-full rounded-image object-cover"
              />
            </a>
            <a href="#" className="flex flex-col text-center text-medium">
              <div className="mb-2">
                <p className="font-semibold">Slate ceramic</p>
                <p className="text-small">Gray</p>
              </div>
              <p className="text-large font-semibold">$48</p>
            </a>
            <Button
              variant="secondary"
              size="sm"
              title="Add to cart"
              className="mt-3 w-full md:mt-4"
            >
              Add to cart
            </Button>
          </div>
          <div>
            <a href="#" className="mb-3 block aspect-[5/6] md:mb-4">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-41.jpg"
                alt="Relume placeholder image"
                className="size-full rounded-image object-cover"
              />
            </a>
            <a href="#" className="flex flex-col text-center text-medium">
              <div className="mb-2">
                <p className="font-semibold">Speckled ceramic</p>
                <p className="text-small">Cream</p>
              </div>
              <p className="text-large font-semibold">$50</p>
            </a>
            <Button
              variant="secondary"
              size="sm"
              title="Add to cart"
              className="mt-3 w-full md:mt-4"
            >
              Add to cart
            </Button>
          </div>
          <div>
            <a href="#" className="mb-3 block aspect-[5/6] md:mb-4">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-2.jpg"
                alt="Relume placeholder image"
                className="size-full rounded-image object-cover"
              />
            </a>
            <a href="#" className="flex flex-col text-center text-medium">
              <div className="mb-2">
                <p className="font-semibold">Matte ceramic</p>
                <p className="text-small">Black</p>
              </div>
              <p className="text-large font-semibold">$48</p>
            </a>
            <Button
              variant="secondary"
              size="sm"
              title="Add to cart"
              className="mt-3 w-full md:mt-4"
            >
              Add to cart
            </Button>
          </div>
          <div>
            <a href="#" className="mb-3 block aspect-[5/6] md:mb-4">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-15.jpg"
                alt="Relume placeholder image"
                className="size-full rounded-image object-cover"
              />
            </a>
            <a href="#" className="flex flex-col text-center text-medium">
              <div className="mb-2">
                <p className="font-semibold">Glazed ceramic</p>
                <p className="text-small">Sage</p>
              </div>
              <p className="text-large font-semibold">$52</p>
            </a>
            <Button
              variant="secondary"
              size="sm"
              title="Add to cart"
              className="mt-3 w-full md:mt-4"
            >
              Add to cart
            </Button>
          </div>
          <div>
            <a href="#" className="mb-3 block aspect-[5/6] md:mb-4">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-45.jpg"
                alt="Relume placeholder image"
                className="size-full rounded-image object-cover"
              />
            </a>
            <a href="#" className="flex flex-col text-center text-medium">
              <div className="mb-2">
                <p className="font-semibold">Rustic ceramic</p>
                <p className="text-small">Terracotta</p>
              </div>
              <p className="text-large font-semibold">$55</p>
            </a>
            <Button
              variant="secondary"
              size="sm"
              title="Add to cart"
              className="mt-3 w-full md:mt-4"
            >
              Add to cart
            </Button>
          </div>
        </div>
        <div className="mt-10 flex justify-center md:mt-14 lg:mt-16">
          <Button variant="secondary" title="View all">
            View all
          </Button>
        </div>
      </div>
    </section>
  );
}
