"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Star, Zap, Crown, Rocket, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const pricingPlans = [
  {
    id: "starter",
    name: "Starter",
    description: "Perfect for startups and small projects",
    icon: Rocket,
    price: {
      monthly: 4999000,
      yearly: 49990000,
    },
    features: [
      "Basic AI Model Integration",
      "1-3 Months Development Time",
      "Core MVP Features",
      "Basic UI/UX Design",
      "Email Support",
      "1 Month Maintenance",
      "Basic Documentation",
      "Source Code Access",
    ],
    excluded: [
      "Custom AI Training",
      "Advanced Analytics",
      "Priority Support",
      "Multiple Revisions",
    ],
    popular: false,
    color: "from-linear-green to-linear-cyan",
  },
  {
    id: "professional",
    name: "Professional",
    description: "Ideal for growing companies",
    icon: Zap,
    price: {
      monthly: 9999000,
      yearly: 99990000,
    },
    features: [
      "Advanced AI Integration",
      "2-4 Months Development",
      "Custom Feature Development",
      "Premium UI/UX Design",
      "Priority Email & Chat Support",
      "3 Months Maintenance",
      "Advanced Documentation",
      "Full Source Code Access",
      "Custom AI Training",
      "Basic Analytics Dashboard",
    ],
    excluded: [
      "Dedicated Team",
      "24/7 Support",
      "Custom Infrastructure",
    ],
    popular: true,
    color: "from-linear-blue to-linear-purple",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Complete solution for large organizations",
    icon: Crown,
    price: {
      monthly: 24999000,
      yearly: 249990000,
    },
    features: [
      "Full AI Solution Development",
      "3-6 Months Development",
      "Unlimited Custom Features",
      "Enterprise UI/UX Design",
      "Dedicated Team & Project Manager",
      "6 Months Maintenance + SLA",
      "Enterprise Documentation",
      "Full Source Code + IP Rights",
      "Custom AI Model Training",
      "Advanced Analytics & Reporting",
      "24/7 Dedicated Support",
      "Custom Infrastructure Setup",
      "Multiple Revisions & Prototypes",
      "Training & Knowledge Transfer",
    ],
    excluded: [],
    popular: false,
    color: "from-linear-purple to-linear-pink",
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="pricing" ref={containerRef} className="py-20 lg:py-32 bg-gradient-to-br from-background via-background to-muted/20">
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
              Harga yang Transparan
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Pilih paket yang sesuai dengan kebutuhan bisnis Anda. Upgrade atau downgrade kapan saja.
          </p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-4 bg-muted/30 border border-border/40 rounded-full px-6 py-3 backdrop-blur-sm"
          >
            <span className={cn(
              "font-medium transition-colors duration-200",
              !isYearly ? "text-foreground" : "text-muted-foreground"
            )}>
              Bulanan
            </span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
              className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-linear-blue data-[state=checked]:to-linear-purple"
            />
            <span className={cn(
              "font-medium transition-colors duration-200",
              isYearly ? "text-foreground" : "text-muted-foreground"
            )}>
              Tahunan
              <span className="ml-2 text-xs bg-gradient-to-r from-linear-green to-linear-cyan text-white px-2 py-1 rounded-full">
                Save 20%
              </span>
            </span>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{ y: plan.popular ? y : 0 }}
              className={cn(
                "relative",
                plan.popular && "md:-mt-4"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <div className="bg-gradient-to-r from-linear-blue to-linear-purple text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Most Popular</span>
                  </div>
                </motion.div>
              )}

              <Card className={cn(
                "h-full relative overflow-hidden border-border/40 transition-all duration-300 hover:shadow-2xl hover:border-linear-blue/40 group",
                plan.popular && "bg-gradient-to-br from-linear-blue/5 to-linear-purple/5 border-linear-blue/30"
              )}>
                {/* Gradient Overlay */}
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                  plan.color
                )} style={{ opacity: plan.popular ? 0.05 : 0 }} />

                <CardHeader className="relative z-10 text-center pb-4">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={cn(
                      "w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center mx-auto mb-4",
                      plan.color
                    )}
                  >
                    <plan.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {plan.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative z-10 text-center pb-6">
                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline justify-center space-x-2">
                      <span className="text-4xl lg:text-5xl font-bold">
                        {formatPrice(isYearly ? plan.price.yearly / 12 : plan.price.monthly)}
                      </span>
                      <span className="text-muted-foreground">/bulan</span>
                    </div>
                    {isYearly && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-sm text-linear-green mt-2"
                      >
                        Billed annually {formatPrice(plan.price.yearly)}
                      </motion.p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 text-left">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index * 0.1) + (featureIndex * 0.02) }}
                        viewport={{ once: true }}
                        className="flex items-start space-x-3"
                      >
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.3 }}
                          className="w-5 h-5 rounded-full bg-gradient-to-r from-linear-green to-linear-cyan flex items-center justify-center mt-0.5 flex-shrink-0"
                        >
                          <Check className="w-3 h-3 text-white" />
                        </motion.div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </motion.li>
                    ))}
                    {plan.excluded.map((feature, featureIndex) => (
                      <li
                        key={feature}
                        className="flex items-start space-x-3 opacity-50"
                      >
                        <div className="w-5 h-5 rounded-full border border-border/40 flex items-center justify-center mt-0.5 flex-shrink-0">
                          <span className="w-2 h-0.5 bg-muted-foreground"></span>
                        </div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="relative z-10 pt-0">
                  <Button
                    size="lg"
                    className={cn(
                      "w-full border-0 transition-all duration-300 group-hover:scale-105",
                      plan.popular
                        ? `bg-gradient-to-r ${plan.color} hover:opacity-90 text-white`
                        : "bg-muted hover:bg-gradient-to-r hover:from-linear-blue hover:to-linear-purple hover:text-white text-foreground"
                    )}
                  >
                    {plan.popular ? (
                      <>
                        <Zap className="w-5 h-5 mr-2" />
                        Get Started Now
                      </>
                    ) : (
                      <>
                        Start Free Trial
                        <HelpCircle className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-muted/30 to-background border border-border/40 rounded-2xl p-8 backdrop-blur-sm">
            <h3 className="text-xl font-semibold mb-4">
              Tidak yakin paket mana yang tepat untuk Anda?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Tim kami siap membantu Anda memilih solusi yang paling sesuai dengan kebutuhan dan budget bisnis Anda.
            </p>
            <Button variant="outline" className="border-border/40 hover:bg-gradient-to-r hover:from-linear-blue/10 hover:to-linear-purple/10 hover:border-linear-blue/40">
              <HelpCircle className="w-5 h-5 mr-2" />
              Konsultasi Gratis
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}