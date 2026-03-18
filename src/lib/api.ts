import { get, post } from "../components/utils/helpers";
import type { UserProfile } from "../types";

export const api = {
    saveProfile: (userId: string, profileData: Omit<UserProfile, "userId" | "updatedAt">) => {
       return post("/profile", { userId, ...profileData });
    },

    generatePlan: (userId: string) => {
        return post("/plan/generate", { userId });
    },

    getCurrentPlan: (userId: string) => {
        return get(`/plan/current?userId=${userId}`);
    }
}