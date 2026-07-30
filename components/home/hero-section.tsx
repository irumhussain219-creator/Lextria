"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingProduce } from "@/components/home/floating-produce";

const TRUST_ITEMS = [
  { icon: Truck, label: "Free Shipping" },
  { icon: BadgeCheck, label: "Fresh Guarantee" },
  { icon: ShieldCheck, label: "Secure Checkout" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: "easeOut" } }),
};

export function HeroSection() {
  return (
    <section className="relative bg-[#F8FFF9] lg:min-h-screen">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 size-96 rounded-full bg-[radial-gradient(circle,#C8FFD7_0%,transparent_70%)] blur-2xl" />
        <div className="absolute -right-24 top-1/3 size-[28rem] rounded-full bg-[radial-gradient(circle,#7EE787_0%,transparent_70%)] opacity-60 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 size-72 rounded-full bg-[radial-gradient(circle,#E8FFF0_0%,transparent_70%)] blur-2xl" />
        <div className="absolute right-10 top-10 size-16 rounded-full border border-[#7EE787]/40" />
        <div className="absolute bottom-24 left-16 size-10 rounded-full border border-[#22C55E]/30" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:min-h-screen lg:grid-cols-2 lg:items-center lg:gap-8 lg:px-8 lg:py-20">
        {/* Left content */}
        <div className="flex flex-col items-start gap-6">
          <motion.span
            initial="hidden"
            animate="show"
            custom={0}
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-4 py-1.5 text-sm font-medium text-[#16A34A]"
          >
            🥬 Fresh Organic Products
          </motion.span>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={0.1}
            variants={fadeUp}
            className="font-heading text-4xl font-bold leading-[1.1] text-[#111827] sm:text-5xl lg:text-6xl"
          >
            <span className="text-[#22C55E]">Fresh</span> Groceries
            <br />
            Delivered to
            <br />
            Your Doorstep
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={0.2}
            variants={fadeUp}
            className="max-w-md text-lg text-muted-foreground"
          >
            High-quality groceries, fresh vegetables, fruits, pantry essentials, and daily household products
            delivered fast across the USA.
          </motion.p>

          <motion.div initial="hidden" animate="show" custom={0.3} variants={fadeUp} className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="gap-1.5 rounded-full bg-[#22C55E] px-7 text-white shadow-lg shadow-[#22C55E]/30 transition-transform hover:-translate-y-0.5 hover:bg-[#16A34A]"
              nativeButton={false}
              render={<Link href="/shop" />}
            >
              Shop Now
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-[#22C55E]/40 px-7 text-[#16A34A] transition-transform hover:-translate-y-0.5 hover:bg-[#22C55E]/10"
              nativeButton={false}
              render={<Link href="#categories" />}
            >
              Browse Categories
            </Button>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            custom={0.4}
            variants={fadeUp}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"
          >
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-1.5 text-sm font-medium text-[#111827]/80">
                <Icon className="size-4 text-[#22C55E]" />
                {label}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right floating composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto w-full max-w-md lg:max-w-none"
        >
          <FloatingProduce />
        </motion.div>
      </div>
    </section>
  );
}
