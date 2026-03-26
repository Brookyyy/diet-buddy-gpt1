import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function extractJson(raw: string): unknown {
  let cleaned = raw.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
  const start = cleaned.search(/[\{\[]/);
  const end = cleaned.lastIndexOf(start !== -1 && cleaned[start] === "[" ? "]" : "}");
  if (start === -1 || end === -1) throw new Error("No JSON found in response");
  cleaned = cleaned.substring(start, end + 1);
  try {
    return JSON.parse(cleaned);
  } catch {
    cleaned = cleaned.replace(/,\s*}/g, "}").replace(/,\s*]/g, "]").replace(/[\x00-\x1F\x7F]/g, "");
    return JSON.parse(cleaned);
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { age, weight, height, goal, dietType } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const goalText = goal === "lose" ? "lose weight" : goal === "gain" ? "gain weight" : "maintain weight";
    const dietText = dietType === "veg" ? "vegetarian" : dietType === "vegan" ? "vegan" : "non-vegetarian";

    const prompt = `Create a personalized daily Indian diet plan:
- Age: ${age} years, Weight: ${weight} kg, Height: ${height} cm
- Goal: ${goalText}
- Diet type: ${dietText}

Return ONLY valid JSON in this exact format (no markdown, no explanation):
{"totalCalories":<number>,"totalProtein":<number>,"meals":{"breakfast":{"name":"Breakfast","items":["item with portion"],"calories":<number>,"protein":<number>},"lunch":{"name":"Lunch","items":["item with portion"],"calories":<number>,"protein":<number>},"dinner":{"name":"Dinner","items":["item with portion"],"calories":<number>,"protein":<number>},"snacks":{"name":"Snacks","items":["item with portion"],"calories":<number>,"protein":<number>}},"tips":["tip1","tip2","tip3"]}

Use authentic Indian food with specific portions (e.g. "2 multigrain rotis with paneer bhurji (150g)").`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        max_tokens: 4096,
        messages: [
          { role: "system", content: "You are an expert Indian nutritionist. Return only raw valid JSON. No markdown. No explanation." },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (!response.ok) {
      const status = response.status;
      const body = await response.text();
      console.error("AI gateway error:", status, body);
      if (status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited. Please try again shortly." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error [${status}]: ${body}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) throw new Error("Empty response from AI");

    console.log("Raw AI response length:", content.length);
    const plan = extractJson(content);

    return new Response(JSON.stringify({ plan }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-diet-plan error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
