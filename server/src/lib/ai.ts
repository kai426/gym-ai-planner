import { ChatPromptTemplate } from '@langchain/core/prompts';
import { ChatOpenAI } from "@langchain/openai";
import dotenv from "dotenv";
import { JsonOutputParser } from '@langchain/core/output_parsers';
import { TrainingPlan, UserProfile } from '../../types';
import { buildPrompt, formatPlanResponse } from '../../utils/constants';

dotenv.config();

const model = new ChatOpenAI({
  apiKey: process.env.AZURE_OPENAI_API_KEY,
  model: process.env.AZURE_OPENAI_API_DEPLOYMENT_NAME ?? "gpt-4o-mini",
  temperature: 0.7,
  configuration: {
    baseURL: process.env.AZURE_OPENAI_API_INSTANCE_NAME,
  },
});

const promptTemplate = ChatPromptTemplate.fromMessages([
    [
        "system",
        "You are an expert fitness trainer and program designer. You must respond with valid JSON only. Do not include any markdown, reasoning, or additional text."
    ],
    ["human", "{prompt}"]
]);

const chain = promptTemplate.pipe(model).pipe(new JsonOutputParser());

export async function generateTrainingPlan(
  profile: Partial<UserProfile>,
): Promise<Omit<TrainingPlan, "id" | "userId" | "version" | "createdAt">> {
  const normalizedProfile: Partial<UserProfile> = {
    goal: profile.goal ?? "bulk",
    experience: profile.experience ?? "intermediate",
    days_per_week: profile.days_per_week ?? 4,
    session_length: profile.session_length ?? 60,
    equipment: profile.equipment ?? "full_gym",
    injuries: profile.injuries ?? undefined,
    preferred_split: profile.preferred_split ?? "upper_lower",
  };

  if (!process.env.AZURE_OPENAI_API_KEY) {
    throw new Error("AZURE_OPENAI_API_KEY is not set in environment variables");
  }

  const prompt = buildPrompt(normalizedProfile as Required<typeof normalizedProfile>);

  try {
    const planData = await chain.invoke({ prompt });
    return formatPlanResponse(planData, normalizedProfile);
  } catch (error) {
    console.error("[AI] Error generating training plan:", error);
    throw error;
  }
}