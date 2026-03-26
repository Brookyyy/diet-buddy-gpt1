import { Flame, Beef, UtensilsCrossed, Coffee, Sun, Moon, Lightbulb } from "lucide-react";

interface Meal {
  name: string;
  items: string[];
  calories: number;
  protein: number;
}

interface DietPlanData {
  totalCalories: number;
  totalProtein: number;
  meals: {
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
    snacks?: Meal;
  };
  tips: string[];
}

interface DietPlanProps {
  plan: DietPlanData;
}

const mealConfig: Record<string, { icon: React.ReactNode; emoji: string }> = {
  breakfast: { icon: <Coffee className="h-5 w-5" />, emoji: "🌅" },
  lunch: { icon: <Sun className="h-5 w-5" />, emoji: "☀️" },
  dinner: { icon: <Moon className="h-5 w-5" />, emoji: "🌙" },
  snacks: { icon: <UtensilsCrossed className="h-5 w-5" />, emoji: "🥜" },
};

const DietPlan = ({ plan }: DietPlanProps) => {
  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="gradient-card rounded-2xl p-6 neon-border shadow-card group hover:neon-border-hover transition-all duration-300 animate-fade-in">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:shadow-glow-sm transition-all">
              <Flame className="h-5 w-5" />
            </div>
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Calories</span>
          </div>
          <p className="text-4xl font-display font-bold text-gradient">{plan.totalCalories}</p>
          <p className="text-xs text-muted-foreground mt-1 font-mono">kcal / day</p>
        </div>
        <div className="gradient-card rounded-2xl p-6 neon-border shadow-card group hover:neon-border-hover transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:shadow-glow-sm transition-all">
              <Beef className="h-5 w-5" />
            </div>
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Protein</span>
          </div>
          <p className="text-4xl font-display font-bold text-gradient">{plan.totalProtein}g</p>
          <p className="text-xs text-muted-foreground mt-1 font-mono">grams / day</p>
        </div>
      </div>

      {/* Meals */}
      {Object.entries(plan.meals).map(([key, meal], index) => (
        <div
          key={key}
          className="gradient-card rounded-2xl p-6 neon-border shadow-card group hover:neon-border-hover transition-all duration-300 animate-fade-in"
          style={{ animationDelay: `${(index + 2) * 0.1}s` }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:shadow-glow-sm transition-all">
                {mealConfig[key]?.icon || <UtensilsCrossed className="h-5 w-5" />}
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground capitalize text-lg">
                  {mealConfig[key]?.emoji} {key}
                </h3>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-xs font-mono bg-primary/10 text-primary px-2.5 py-1 rounded-lg">{meal.calories} kcal</span>
              <span className="text-xs font-mono bg-muted text-muted-foreground px-2.5 py-1 rounded-lg">{meal.protein}g protein</span>
            </div>
          </div>
          <ul className="space-y-2.5 ml-1">
            {meal.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-secondary-foreground">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shadow-glow-sm flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {/* Tips */}
      {plan.tips && plan.tips.length > 0 && (
        <div className="gradient-card rounded-2xl p-6 neon-border shadow-card animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
              <Lightbulb className="h-5 w-5" />
            </div>
            <h3 className="font-display font-bold text-foreground text-lg">Pro Tips</h3>
          </div>
          <ul className="space-y-3">
            {plan.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="text-primary font-mono text-xs mt-0.5">0{i + 1}</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DietPlan;
export type { DietPlanData };
