"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Box, Sphere, Cone, Torus, GradientTexture } from "@react-three/drei";
import { Brain, Cpu, Globe, Zap, Code, Database, Shield, Rocket } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// 3D Components
function AnimatedBox({ position, color, rotationSpeed }: { position: [number, number, number]; color: string; rotationSpeed: number }) {
  const meshRef = useRef<any>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += rotationSpeed;
      meshRef.current.rotation.y += rotationSpeed;
    }
  });

  return (
    <Box ref={meshRef} position={position} args={[1, 1, 1]}>
      <meshStandardMaterial color={color} />
    </Box>
  );
}

function AnimatedSphere({ position, color, scale }: { position: [number, number, number]; color: string; scale: number }) {
  const meshRef = useRef<any>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.scale.x = 1 + Math.sin(state.clock.elapsedTime) * 0.1;
      meshRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <Sphere ref={meshRef} position={position} args={[scale, 32, 32]}>
      <meshStandardMaterial color={color} />
    </Sphere>
  );
}

function ServiceScene({ serviceId }: { serviceId: number }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <pointLight position={[-10, -10, -10]} color="#5E5CE6" intensity={0.5} />

      {serviceId === 0 && (
        <>
          <AnimatedBox position={[0, 0, 0]} color="#5E5CE6" rotationSpeed={0.01} />
          <AnimatedSphere position={[2, 0, 0]} color="#BF5AF2" scale={0.5} />
          <AnimatedBox position={[-2, 0, 0]} color="#30D158" rotationSpeed={0.02} />
        </>
      )}

      {serviceId === 1 && (
        <>
          <AnimatedSphere position={[0, 0, 0]} color="#FF9F0A" scale={1} />
          <Cone position={[2, 0, 0]} args={[0.5, 1, 8]} rotation={[0, 0, Math.PI / 2]}>
            <meshStandardMaterial color="#FF2D55" />
          </Cone>
          <Torus position={[-2, 0, 0]} args={[0.7, 0.3, 16, 16]} rotation={[Math.PI / 4, 0, 0]}>
            <meshStandardMaterial color="#32D74B" />
          </Torus>
        </>
      )}

      {serviceId === 2 && (
        <>
          <Torus position={[0, 0, 0]} args={[1, 0.4, 16, 16]} rotation={[Math.PI / 4, 0, 0]}>
            <meshStandardMaterial color="#FFCC02" />
          </Torus>
          <AnimatedSphere position={[0, 1.5, 0]} color="#5E5CE6" scale={0.3} />
          <AnimatedBox position={[0, -1.5, 0]} color="#BF5AF2" rotationSpeed={0.015} />
        </>
      )}

      {serviceId === 3 && (
        <>
          <Box position={[0, 0, 0]} args={[1.5, 1.5, 1.5]}>
            <meshStandardMaterial color="#30D158" />
          </Box>
          <AnimatedSphere position={[1.5, 1.5, 0]} color="#FF2D55" scale={0.3} />
          <AnimatedSphere position={[-1.5, -1.5, 0]} color="#FF9F0A" scale={0.3} />
          <AnimatedSphere position={[1.5, -1.5, 0]} color="#5E5CE6" scale={0.3} />
          <AnimatedSphere position={[-1.5, 1.5, 0]} color="#BF5AF2" scale={0.3} />
        </>
      )}

      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
    </>
  );
}

const services = [
  {
    id: 0,
    icon: Brain,
    title: "AI Development",
    description: "Pengembangan solusi AI custom dengan machine learning, NLP, dan computer vision",
    features: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics"],
    color: "from-linear-blue to-linear-purple"
  },
  {
    id: 1,
    icon: Cpu,
    title: "MVP Creation",
    description: "Building minimum viable products dengan teknologi terkini dan best practices",
    features: ["Rapid Prototyping", "User-Centered Design", "Scalable Architecture", "Agile Development"],
    color: "from-linear-purple to-linear-pink"
  },
  {
    id: 2,
    icon: Globe,
    title: "Web Applications",
    description: "Aplikasi web modern dengan responsive design dan performa optimal",
    features: ["React/Next.js", "Progressive Web Apps", "E-commerce Solutions", "Real-time Applications"],
    color: "from-linear-pink to-linear-orange"
  },
  {
    id: 3,
    icon: Shield,
    title: "Enterprise Solutions",
    description: "Solusi enterprise-scale dengan security dan compliance terjamin",
    features: ["Cloud Architecture", "Security Implementation", "API Development", "Data Analytics"],
    color: "from-linear-green to-linear-cyan"
  }
];

export default function Services() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const springY = useSpring(y, { stiffness: 100, damping: 20 });

  return (
    <section id="services" ref={containerRef} className="py-20 lg:py-32 bg-gradient-to-br from-background via-background/95 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-parkinsans mb-6">
            <span className="bg-gradient-to-r from-linear-blue via-linear-purple to-linear-pink bg-clip-text text-transparent">
              Layanan Kami
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Solusi teknologi end-to-end untuk transformasi digital bisnis Anda
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <Card className="h-full bg-gradient-to-br from-background to-muted/30 border-border/40 hover:border-linear-blue/40 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center`}
                    >
                      <service.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <div className="w-32 h-32">
                      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                        <Suspense fallback={null}>
                          <ServiceScene serviceId={service.id} />
                        </Suspense>
                      </Canvas>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:bg-gradient-to-r group-hover:from-linear-blue group-hover:to-linear-purple group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index * 0.1) + (featureIndex * 0.05) }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-2"
                      >
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 180 }}
                          transition={{ duration: 0.3 }}
                          className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`}
                        />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Button className={`w-full bg-gradient-to-r ${service.color} hover:opacity-90 text-white border-0 group-hover:scale-105 transition-all duration-300`}>
                    Pelajari Lebih Lanjut
                    <Zap className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-br from-linear-blue/10 to-linear-purple/10 border border-linear-blue/20 rounded-2xl p-8 lg:p-12 backdrop-blur-sm">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4 bg-gradient-to-r from-linear-blue to-linear-purple bg-clip-text text-transparent">
              Siap Memulai Proyek Anda?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Konsultasi gratis dengan tim AI expert kami dan dapatkan solusi terbaik untuk bisnis Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-linear-blue to-linear-purple hover:from-linear-blue/90 hover:to-linear-purple/90 text-white border-0">
                <Rocket className="w-5 h-5 mr-2" />
                Mulai Konsultasi
              </Button>
              <Button size="lg" variant="outline" className="border-border/40 hover:bg-gradient-to-r hover:from-linear-blue/10 hover:to-linear-purple/10 hover:border-linear-blue/40">
                <Database className="w-5 h-5 mr-2" />
                Lihat Case Study
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}