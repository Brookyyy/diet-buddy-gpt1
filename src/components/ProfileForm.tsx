import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dumbbell, Target, Scale, Ruler } from "lucide-react";

interface UserProfile {
  age: string;
  weight: string;
  height: string;
  goal: string;
  dietType: string;
}

interface ProfileFormProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

const ProfileForm = ({ onSubmit, isLoading }: ProfileFormProps) => {
  const [profile, setProfile] = useState<UserProfile>({
    age: "",
    weight: "",
    height: "",
    goal: "lose",
    dietType: "veg",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.age && profile.weight && profile.height) {
      onSubmit(profile);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl gradient-primary shadow-glow-sm">
          <Dumbbell className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-lg font-display font-bold text-foreground">Your Profile</h2>
          <p className="text-xs text-muted-foreground">Enter your details below</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="age" className="text-muted-foreground text-xs uppercase tracking-wider flex items-center gap-1.5">
            <Target className="h-3 w-3 text-primary" /> Age
          </Label>
          <Input
            id="age"
            type="number"
            placeholder="25"
            value={profile.age}
            onChange={(e) => setProfile({ ...profile, age: e.target.value })}
            className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl h-11 transition-all focus:neon-border focus:shadow-glow-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="weight" className="text-muted-foreground text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Scale className="h-3 w-3 text-primary" /> Weight (kg)
            </Label>
            <Input
              id="weight"
              type="number"
              placeholder="70"
              value={profile.weight}
              onChange={(e) => setProfile({ ...profile, weight: e.target.value })}
              className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl h-11 transition-all focus:shadow-glow-sm"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="height" className="text-muted-foreground text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Ruler className="h-3 w-3 text-primary" /> Height (cm)
            </Label>
            <Input
              id="height"
              type="number"
              placeholder="170"
              value={profile.height}
              onChange={(e) => setProfile({ ...profile, height: e.target.value })}
              className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl h-11 transition-all focus:shadow-glow-sm"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-muted-foreground text-xs uppercase tracking-wider">Goal</Label>
          <Select value={profile.goal} onValueChange={(v) => setProfile({ ...profile, goal: v })}>
            <SelectTrigger className="bg-muted/50 border-border text-foreground rounded-xl h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border rounded-xl">
              <SelectItem value="lose">🔥 Lose Weight</SelectItem>
              <SelectItem value="gain">💪 Gain Weight</SelectItem>
              <SelectItem value="maintain">⚖️ Maintain Weight</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-muted-foreground text-xs uppercase tracking-wider">Diet Type</Label>
          <Select value={profile.dietType} onValueChange={(v) => setProfile({ ...profile, dietType: v })}>
            <SelectTrigger className="bg-muted/50 border-border text-foreground rounded-xl h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border rounded-xl">
              <SelectItem value="veg">🥬 Vegetarian</SelectItem>
              <SelectItem value="nonveg">🍗 Non-Vegetarian</SelectItem>
              <SelectItem value="vegan">🌱 Vegan</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isLoading || !profile.age || !profile.weight || !profile.height}
        variant="neon"
        size="lg"
        className="w-full"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
            Generating...
          </span>
        ) : (
          "Generate My Diet Plan ✨"
        )}
      </Button>
    </form>
  );
};

export default ProfileForm;
