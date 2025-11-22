"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Brain, Zap, ArrowRight, Sparkles, Code, Cpu, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

// Animated background particles
function Particle({ x, y }: { x: number; y: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 bg-gradient-to-r from-linear-blue to-linear-purple rounded-full"
      style={{ left: x, top: y }}
      animate={{
        x: [0, Math.random() * 100 - 50],
        y: [0, Math.random() * 100 - 50],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: Math.random() * 3 + 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function FloatingIcon({ Icon, delay, x, y }: { Icon: any; delay: number; x: number; y: number }) {
  return (
    <motion.div
      className="absolute text-linear-purple/20"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{
        rotate: [0, 360],
        scale: [1, 1.2, 1],
        x: [0, 30, -30, 0],
        y: [0, -20, 20, 0],
      }}
      transition={{
        duration: 20 + delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Icon className="w-12 h-12" />
    </motion.div>
  );
}

export default function Hero() {
  const [particles, setParticles] = useState<{ x: number; y: number }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const springY = useSpring(y, { stiffness: 100, damping: 20 });
  const springOpacity = useSpring(opacity, { stiffness: 100, damping: 20 });
  const springScale = useSpring(scale, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setParticles(newParticles);
  }, []);

  const features = [
    { icon: Brain, text: "AI-Powered Solutions" },
    { icon: Zap, text: "Lightning Fast Development" },
    { icon: Code, text: "Clean, Scalable Code" },
  ];

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background/95 to-background/90">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-linear-blue/20 to-linear-purple/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, -100, 0],
            y: [0, -100, 100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-linear-purple/20 to-linear-pink/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 100, 0],
            y: [0, 100, -100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Floating Icons */}
        <FloatingIcon Icon={Cpu} delay={0} x={10} y={20} />
        <FloatingIcon Icon={Globe} delay={2} x={80} y={10} />
        <FloatingIcon Icon={Code} delay={4} x={20} y={80} />
        <FloatingIcon Icon={Brain} delay={6} x={70} y={70} />

        {/* Particles */}
        {particles.map((particle, index) => (
          <Particle key={index} x={`${particle.x}%`} y={`${particle.y}%`} />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={{ y: springY, opacity: springOpacity, scale: springScale }}
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-linear-blue/10 to-linear-purple/10 border border-linear-blue/20 rounded-full px-4 py-2 mb-8 backdrop-blur-sm"
        >
          <Sparkles className="w-4 h-4 text-linear-purple" />
          <span className="text-sm font-medium bg-gradient-to-r from-linear-blue to-linear-purple bg-clip-text text-transparent">
            AI-Powered MVP Development
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-parkinsans mb-6"
        >
          <span className="block mb-2">Wujudkan MVP</span>
          <span className="block bg-gradient-to-r from-linear-blue via-linear-purple to-linear-pink bg-clip-text text-transparent">
            dengan Kekuatan AI
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Kami membantu startup dan enterprise mengembangkan produk digital inovatif
          dengan teknologi AI terkini. Dari ide hingga produk siap launch dalam waktu singkat.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-linear-blue to-linear-purple hover:from-linear-blue/90 hover:to-linear-purple/90 text-white border-0 text-lg px-8 py-6 group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Mulai Proyek Anda
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-linear-purple to-linear-pink opacity-0 group-hover:opacity-100 transition-opacity"
              initial={false}
            />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 border-border/40 hover:bg-gradient-to-r hover:from-linear-blue/10 hover:to-linear-purple/10 hover:border-linear-blue/40"
          >
            Lihat Portfolio
          </Button>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-background to-muted/30 border border-border/40 rounded-xl p-6 backdrop-blur-sm"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-12 h-12 bg-gradient-to-br from-linear-blue/20 to-linear-purple/20 rounded-lg flex items-center justify-center mb-4 mx-auto"
              >
                <feature.icon className="w-6 h-6 text-linear-purple" />
              </motion.div>
              <p className="text-sm font-medium text-muted-foreground">{feature.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-6 h-10 border-2 border-border/40 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-1 h-3 bg-gradient-to-b from-linear-blue to-linear-purple rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}