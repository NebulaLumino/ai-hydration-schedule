import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.OPENAI_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { weight, activityLevel, climate, waterIntake, caffeineIntake, alcoholIntake, supplements, healthGoals } = await req.json();

    const prompt = `You are a hydration and nutrition expert. Generate a personalized daily hydration and supplement schedule based on the following information.

**Personal Information:**
- Body Weight: ${weight || "Not provided"} lbs/kg
- Activity Level: ${activityLevel || "Moderately active"}
- Climate: ${climate || "Temperate"}
- Current Water Intake: ${waterIntake || "Moderate (4-6 glasses/day)"}
- Caffeine Consumption: ${caffeineIntake || "Moderate (1-2 drinks/day)"}
- Alcohol Consumption: ${alcoholIntake || "Occasional"}
- Supplements: ${supplements || "None"}
- Health Goals: ${healthGoals || "General wellness"}

Generate a comprehensive hydration and supplement plan:

## 💧 Daily Hydration Needs
Calculate and explain their ideal daily water intake based on their weight and activity level. Include the formula used.

## 🕐 Personalized Hourly Hydration Schedule
A full day schedule (wake to sleep) with specific times and amounts to drink. Account for meals, exercise, and evening wind-down.

## 🥤 What to Drink (Beyond Water)
Alternatives to plain water — herbal teas, electrolyte drinks, water-rich foods — and when to use them.

## ☕ Caffeine & Alcohol Balance
How caffeine and alcohol affect hydration, and specific recommendations for balancing them with water intake.

## 💊 Supplement Timing Guide
When to take supplements (morning, with food, evening) for best absorption. Include common supplements like Vitamin D, Magnesium, Omega-3, B-Complex.

## 🌊 Signs of Dehydration to Watch For
Early and advanced signs of dehydration and how to recover quickly.

## 🍉 Hydration-Boosting Foods
Top 10 water-rich foods to include in their diet for extra hydration.

Be specific with amounts (oz/ml) and timing. Make it practical for a real daily routine.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1300,
      temperature: 0.6,
    });

    const plan = completion.choices[0]?.message?.content;
    if (!plan) {
      return NextResponse.json({ error: "Failed to generate hydration plan." }, { status: 500 });
    }

    return NextResponse.json({ plan });
  } catch (error: unknown) {
    console.error("Hydration plan error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
