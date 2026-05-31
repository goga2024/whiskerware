"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import React from "react";
import { Add } from "relume-icons";

export function Faq11() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2 badge-alt alternate logo-alt">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto w-full max-w-lg text-center">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">Questions</h2>
            <p className="text-medium">
              Find answers about our bowls, shipping, and care
            </p>
          </div>
        </div>
        <Accordion type="multiple">
          <div className="grid w-full grid-cols-1 items-start gap-x-8 gap-y-4 md:grid-cols-2">
            <Card>
              <AccordionItem
                value="item-faq11_accordion"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                >
                  What material are they made from?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  Whiskerware bowls are made from food-grade ceramic that's
                  safe, durable, and easy to clean. The material is non-toxic
                  and recommended by veterinarians.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-faq11_accordion-2"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                >
                  Are they dishwasher safe?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  Yes. All Whiskerware bowls are dishwasher safe and can be
                  placed on the top rack. Hand washing is also fine if you
                  prefer.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-faq11_accordion-3"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                >
                  Will the bowl slip on my floor?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  No. The anti-skid base is designed to stay in place on any
                  floor type. Your cat can eat without the bowl moving.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-faq11_accordion-4"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                >
                  How much does shipping cost?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  Shipping is free on all orders over fifty dollars. Standard
                  delivery takes five to seven business days.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-faq11_accordion-5"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                >
                  Can I return a bowl if my cat doesn't like it?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  We offer a thirty-day return policy. If your cat doesn't take
                  to the bowl, we'll make it right.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-faq11_accordion-6"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                >
                  Do you offer bulk discounts?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  Yes. Contact our team for pricing on orders of five or more
                  bowls. We work with shelters and rescues.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-faq11_accordion-7"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                >
                  Are the bowls microwave safe?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  The ceramic itself is microwave safe, but we recommend hand
                  washing to preserve the finish and keep the bowl in top
                  condition.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-faq11_accordion-8"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                >
                  How do I clean stubborn stains?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  A soft sponge and warm soapy water work best. For tough
                  stains, let the bowl soak for a few minutes before scrubbing
                  gently.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-faq11_accordion-9"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                >
                  Do you ship internationally?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  Currently we ship within the United States only. International
                  orders are coming soon.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-faq11_accordion-10"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                >
                  Question text goes here
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros elementum tristique. Duis
                  cursus, mi quis viverra ornare, eros dolor interdum nulla, ut
                  commodo diam libero vitae erat. Aenean faucibus nibh et justo
                  cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus
                  tristique posuere.
                </AccordionContent>
              </AccordionItem>
            </Card>
          </div>
        </Accordion>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-h4 font-bold md:mb-4">Need more help?</h4>
          <p className="text-medium">Reach out to our team anytime</p>
          <div className="mt-6 md:mt-8">
            <Button title="Contact us" variant="secondary">
              Contact us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
