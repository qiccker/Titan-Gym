import { useState } from "react";
import { Check, Shield, Zap, Star, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Topbar from "../components/dashboard/Topbar";
import { toast } from "sonner";

export default function Membership() {
  const [loading, setLoading] = useState(false);
  const [activePlan, setActivePlan] = useState(null);

  const plans = [
    {
      id: "1-month",
      name: "Monthly Flex",
      duration: "1 Month",
      price: "2,999",
      originalPrice: "2,999",
      priceNum: 2999,
      discount: "0%",
      icon: Zap,
      features: ["Full gym access", "Locker room access", "1 Personal training session"],
      popular: false,
    },
    {
      id: "3-month",
      name: "Quarterly Commitment",
      duration: "3 Months",
      price: "7,999",
      originalPrice: "8,997",
      priceNum: 7999,
      discount: "11%",
      icon: Shield,
      features: ["Full gym access", "Locker room access", "3 Personal training sessions", "Guest passes (1/mo)"],
      popular: false,
    },
    {
      id: "6-month",
      name: "Half-Year Pro",
      duration: "6 Months",
      price: "14,999",
      originalPrice: "17,994",
      priceNum: 14999,
      discount: "17%",
      icon: Star,
      features: ["Full gym access", "All classes included", "6 Personal training sessions", "Guest passes (2/mo)"],
      popular: true,
    },
    {
      id: "12-month",
      name: "Annual Titan",
      duration: "12 Months",
      price: "24,999",
      originalPrice: "35,988",
      priceNum: 24999,
      discount: "30%",
      icon: Sparkles,
      features: ["Full gym access", "All classes included", "Unlimited guest passes", "Free supplements package (monthly)"],
      popular: false,
    },
  ];

  const handlePurchase = (plan) => {
    setLoading(true);
    setActivePlan(plan.id);
    
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      setActivePlan(null);
      toast.success(`Successfully subscribed to ${plan.name}!`, {
        description: `Your card has been charged ₹${plan.price}.`,
      });
    }, 1500);
  };

  return (
    <>
      <Topbar title="Membership Plans" subtitle="Choose the right plan to achieve your fitness goals" />
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mt-4">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <div 
              key={plan.id} 
              className={`glass-card relative flex flex-col p-6 transition-all hover:translate-y-[-4px] ${plan.popular ? 'ring-2 ring-primary shadow-[0_0_30px_rgba(var(--primary),0.2)]' : 'border-white/10'}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-lg">
                  MOST POPULAR
                </div>
              )}
              
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.03] shadow-inner ring-1 ring-white/10">
                <Icon className={`h-6 w-6 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
              </div>
              
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{plan.duration}</p>
              
              <div className="mb-6 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight">₹{plan.price}</span>
                {plan.discount !== "0%" && (
                  <span className="text-sm text-muted-foreground line-through">₹{plan.originalPrice}</span>
                )}
              </div>
              
              {plan.discount !== "0%" && (
                <div className="mb-6 inline-block rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-500">
                  Save {plan.discount}
                </div>
              )}

              <div className="mb-8 flex-1 space-y-3">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-primary">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                onClick={() => handlePurchase(plan)}
                disabled={loading}
                className={`w-full ${plan.popular ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-white/5 text-foreground hover:bg-white/10'}`}
              >
                {loading && activePlan === plan.id ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  "Select Plan"
                )}
              </Button>
            </div>
          );
        })}
      </div>
    </>
  );
}
