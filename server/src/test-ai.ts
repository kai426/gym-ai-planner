import { generateTrainingPlan } from "./lib/ai";

async function main() {
  console.log("[TEST] Gerando plano de treino...");

  const result = await generateTrainingPlan({
    goal: "bulk",
    experience: "intermediate",
    days_per_week: 4,
    session_length: 60,
    equipment: "full_gym",
    injuries: null,
    preferred_split: "upper_lower",
  });

  console.log("[TEST] Plano gerado com sucesso:");
  console.log(JSON.stringify(result, null, 2));
}

main().catch(console.error);