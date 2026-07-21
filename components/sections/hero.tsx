"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export function Hero() {
  return (
    <Section className="grid items-center gap-12 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-semibold tracking-tight text-charcoal md:text-6xl">
          Parenting, simplified.
        </h1>
        <p className="mt-6 max-w-md text-lg text-charcoal/80">
          From baby&apos;s first days to the first bike, Mamma Mia! guides
          your family, helps you make smarter decisions and gives new life
          to everything your child no longer needs.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/dashboard"
            className={buttonVariants({
              size: "lg",
              className: "bg-forest hover:bg-forest/90",
            })}
          >
            See how it works
          </Link>
          <Button size="lg" variant="outline">
            Explore the experience
          </Button>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="overflow-hidden rounded-2xl shadow-xl aspect-[4/3]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=900&q=80"
          alt="A young family smiling together at home"
          className="h-full w-full object-cover"
        />
      </motion.div>
    </Section>
  );
}
