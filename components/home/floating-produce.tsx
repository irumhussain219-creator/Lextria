"use client";

import { motion } from "framer-motion";
import { Star, Truck, Leaf, ShoppingBasket } from "lucide-react";
import {
  LettuceIcon,
  BroccoliIcon,
  TomatoIcon,
  CarrotIcon,
  CornIcon,
  OrangeIcon,
  AppleIcon,
  BananaIcon,
  StrawberryIcon,
  AvocadoIcon,
  MilkIcon,
  BreadIcon,
} from "@/components/home/produce-icons";

interface ProduceItem {
  Icon: React.ComponentType<{ className?: string }>;
  top: string;
  left: string;
  size: number;
  rotate: number;
  delay: number;
  duration: number;
}

const PRODUCE_ITEMS: ProduceItem[] = [
  { Icon: LettuceIcon, top: "4%", left: "38%", size: 78, rotate: -6, delay: 0, duration: 4.2 },
  { Icon: TomatoIcon, top: "12%", left: "68%", size: 62, rotate: 10, delay: 0.4, duration: 3.6 },
  { Icon: CarrotIcon, top: "30%", left: "84%", size: 68, rotate: 18, delay: 0.8, duration: 4.6 },
  { Icon: CornIcon, top: "58%", left: "86%", size: 66, rotate: -12, delay: 0.2, duration: 4.0 },
  { Icon: OrangeIcon, top: "78%", left: "70%", size: 60, rotate: 8, delay: 0.6, duration: 3.8 },
  { Icon: StrawberryIcon, top: "86%", left: "42%", size: 58, rotate: -8, delay: 1.0, duration: 4.4 },
  { Icon: AppleIcon, top: "78%", left: "14%", size: 64, rotate: 14, delay: 0.3, duration: 4.1 },
  { Icon: BananaIcon, top: "56%", left: "0%", size: 70, rotate: -16, delay: 0.7, duration: 3.9 },
  { Icon: AvocadoIcon, top: "28%", left: "2%", size: 60, rotate: 6, delay: 0.5, duration: 4.3 },
  { Icon: BroccoliIcon, top: "10%", left: "16%", size: 58, rotate: -10, delay: 0.9, duration: 4.5 },
  { Icon: MilkIcon, top: "40%", left: "40%", size: 74, rotate: 4, delay: 0.1, duration: 4.0 },
  { Icon: BreadIcon, top: "46%", left: "62%", size: 66, rotate: -6, delay: 0.55, duration: 4.2 },
];

const STAT_CARDS = [
  { icon: Star, label: "4.9 Customer Rating", position: "top-[2%] -left-4 sm:-left-8" },
  { icon: Truck, label: "Same Day Delivery", position: "top-[18%] -right-4 sm:-right-10" },
  { icon: Leaf, label: "100% Fresh Produce", position: "bottom-[14%] -left-6 sm:-left-12" },
  { icon: ShoppingBasket, label: "10,000+ Products", position: "bottom-[0%] -right-2 sm:-right-6" },
];

const PARTICLES = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  top: `${8 + ((i * 37) % 84)}%`,
  left: `${5 + ((i * 53) % 90)}%`,
  size: 3 + (i % 3) * 2,
  delay: i * 0.3,
}));

export function FloatingProduce() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      {/* Glassmorphism glow disc */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-[8%] rounded-full border border-white/40 bg-white/30 shadow-[0_20px_80px_-20px_rgba(34,197,94,0.35)] backdrop-blur-2xl"
      />
      <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-white/60 to-[#BBF7D0]/40 blur-2xl" />

      {/* Floating leaf particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#4ADE80]/50"
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
          animate={{ y: [0, -14, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3 + (p.id % 3), repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}

      {/* Produce items */}
      {PRODUCE_ITEMS.map(({ Icon, top, left, size, rotate, delay, duration }, index) => (
        <motion.div
          key={index}
          className="absolute drop-shadow-[0_18px_20px_rgba(15,23,42,0.18)]"
          style={{ top, left, width: size, height: size }}
          initial={{ opacity: 0, y: 30, rotate: 0 }}
          animate={{
            opacity: 1,
            y: [0, -10, 0],
            rotate: [rotate, rotate + 4, rotate],
          }}
          transition={{
            opacity: { duration: 0.6, delay: delay * 0.3 },
            y: { duration, repeat: Infinity, delay, ease: "easeInOut" },
            rotate: { duration: duration + 1, repeat: Infinity, delay, ease: "easeInOut" },
          }}
        >
          <Icon className="size-full" />
        </motion.div>
      ))}

      {/* Floating stat cards */}
      {STAT_CARDS.map(({ icon: StatIcon, label, position }, index) => (
        <motion.div
          key={label}
          className={`absolute ${position} z-10 flex items-center gap-2 rounded-2xl border border-white/50 bg-white/70 px-3 py-2 shadow-lg backdrop-blur-md`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.6 + index * 0.15 },
            y: { duration: 3.4 + index * 0.4, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 },
          }}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#16A34A]">
            <StatIcon className="size-4" fill={StatIcon === Star ? "#16A34A" : "none"} />
          </span>
          <span className="whitespace-nowrap text-xs font-semibold text-[#111827]">{label}</span>
        </motion.div>
      ))}
    </div>
  );
}
