import { useState } from "react";
import { Leaf, Sparkles, Zap, Activity, LogOut } from "lucide-react";
import ProfileForm from "@/components/ProfileForm";
import DietPlan from "@/components/DietPlan";
import NutritionChat from "@/components/NutritionChat";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import type { DietPlanData } from "@/components/DietPlan";

const Index = () => {
  const [dietPlan, setDietPlan] = useState<DietPlanData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { user, signOut } = useAuth();

  const handleGeneratePlan = async (profile: {
    age: string; weight: string; height: string; goal: string; dietType: string;
  }) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-diet-plan", { body: profile });
      if (error) throw error;
      setDietPlan(data.plan);
      toast.success("Your personalized diet plan is ready! 🎯");
    } catch {
      toast.error("Failed to generate diet plan. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 gradient-glow pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-72 h-72 bg-primary/3 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-border glass">
        <div className="container max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl gradient-primary shadow-glow-sm">
              <Leaf className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-foreground tracking-tight">
                Nutri<span className="text-gradient">Coach</span>
              </h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">AI-Powered Nutrition</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 text-primary text-xs font-mono bg-primary/10 px-3 py-1.5 rounded-lg neon-border">
              <Zap className="h-3 w-3" />
              <span>AI Powered</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
              <Activity className="h-3 w-3 text-primary animate-pulse-glow" />
              <span>Live</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{user?.email}</span>
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 container max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-[420px_1fr] gap-8">
          {/* Form */}
          <div>
            <div className="gradient-card rounded-2xl p-6 neon-border shadow-card sticky top-8">
              <ProfileForm onSubmit={handleGeneratePlan} isLoading={isLoading} />
            </div>
          </div>

          {/* Plan */}
          <div>
            {dietPlan ? (
              <DietPlan plan={dietPlan} />
            ) : (
              <div className="gradient-card rounded-2xl p-16 neon-border shadow-card flex flex-col items-center justify-center text-center min-h-[500px]">
                <div className="relative mb-8">
                  <div className="p-5 rounded-2xl bg-primary/10 neon-border animate-float">
                    <Leaf className="h-14 w-14 text-primary" />
                  </div>
                  <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-xl" />
                </div>
                <h2 className="text-3xl font-display font-bold text-foreground mb-3">
                  Your Diet Plan <span className="text-gradient">Awaits</span>
                </h2>
                <p className="text-muted-foreground max-w-sm leading-relaxed">
                  Fill in your details and let our AI craft a personalized Indian diet plan tailored to your fitness goals.
                </p>
                <div className="flex items-center gap-2 mt-6 text-xs text-muted-foreground font-mono">
                  <Sparkles className="h-3 w-3 text-primary" />
                  Powered by advanced AI nutrition models
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <NutritionChat />
    </div>
  );
};

export default Index;
