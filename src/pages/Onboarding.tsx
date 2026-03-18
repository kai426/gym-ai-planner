import { RedirectToSignIn, SignedIn } from "@neondatabase/neon-js/auth/react";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import { Select } from "../components/ui/Select";
import { daysOptions, equipmentOptions, experienceOptions, goalOptions, sessionOptions, splitOptions } from "../components/utils";
import React, { useState } from "react";
import { Textarea } from "../components/ui/Textarea";
import { Button } from "../components/ui/Button";
import { ArrowRight, Loader2 } from "lucide-react";
import type { UserProfile } from "../types";
import { useNavigate } from "react-router-dom";

export default function Onboarding() {
    const { user, saveProfile, generatePlan } = useAuth();
    const [formData, setFormData] = useState({
        goal: "bulk",
        experience: "intermediate",
        daysPerWeek: "4",
        sessionLength: "60",
        equipment: "full_gym",
        injuries: "",
        preferredSplit: "upper_lower",
    });

    const [isGenerating, setIsGenerating] = useState(false);
    const [isError, setIsError] = useState("");
    const navigate = useNavigate();

    const updateForm = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    }

    async function handleQuestionnaire(e: React.SubmitEvent) {
        e.preventDefault();

        const profile: Omit<UserProfile, "userId" | "updatedAt"> = {
            goal: formData.goal as UserProfile["goal"],
            experience: formData.experience as UserProfile["experience"],
            daysPerWeek: parseInt(formData.daysPerWeek),
            sessionLength: parseInt(formData.sessionLength),
            equipment: formData.equipment as UserProfile["equipment"],
            injuries: formData.injuries || undefined,
            preferredSplit: formData.preferredSplit as UserProfile["preferredSplit"],
        };

        try {
            await saveProfile(profile);
            setIsGenerating(true);
            await generatePlan();
            navigate("/profile");
        } catch (err) {
            setIsError(err instanceof Error ? err.message : "An error occurred");
        } finally {
            setIsGenerating(false);
        }
    }

    if (!user) {
        return <RedirectToSignIn />;
    }
    return (
        <SignedIn>
            <div className="min-h-screen pt-24 pb-12 px-6">
                <div className="max-w-xl mx-auto">
                    {/* Progresso Indicador */}

                    {/* Passo 1: Questionário */}
                    {!isGenerating ? (
                        <Card variant="bordered">
                            <h1 className="text-2xl font-bold mb-2">Nos Fale Sobre Você</h1>
                            <p className="text-muted mb-6">Ajude-nos a criar o plano perfeito para você.</p>

                            <form className="space-y-5" onSubmit={handleQuestionnaire}>
                                <Select
                                    id="goal"
                                    label="Qual é o seu objetivo principal?"
                                    options={goalOptions}
                                    value={formData.goal}
                                    onChange={(e) => updateForm("goal", e.target.value)}
                                />

                                <Select
                                    id="experience"
                                    label="Qual é o seu nível de experiência?"
                                    options={experienceOptions}
                                    value={formData.experience}
                                    onChange={(e) => updateForm("experience", e.target.value)}
                                />

                                <div className="grid grid-cols-2 gap-4">
                                    <Select
                                        id="daysPerWeek"
                                        label="Quantos dias por semana você pretende treinar?"
                                        options={daysOptions}
                                        value={formData.daysPerWeek}
                                        onChange={(e) => updateForm("daysPerWeek", e.target.value)}
                                    />

                                    <Select
                                        id="sessionLength"
                                        label="Qual a duração média de cada sessão de treino?"
                                        options={sessionOptions}
                                        value={formData.sessionLength}
                                        onChange={(e) => updateForm("sessionLength", e.target.value)}
                                    />
                                </div>

                                <Select
                                    id="equipment"
                                    label="Qual tipo de equipamento você tem disponível?"
                                    options={equipmentOptions}
                                    value={formData.equipment}
                                    onChange={(e) => updateForm("equipment", e.target.value)}
                                />

                                <Select
                                    id="preferredSplit"
                                    label="Qual divisão de treino você prefere?"
                                    options={splitOptions}
                                    value={formData.preferredSplit}
                                    onChange={(e) => updateForm("preferredSplit", e.target.value)}
                                />

                                <Textarea
                                    id="injuries"
                                    label="Você tem alguma lesão ou limitação que devemos considerar? (opcional)"
                                    placeholder="Ex: dores na lombar, tendinite, etc..."
                                    rows={3}
                                    value={formData.injuries}
                                    onChange={(e) => updateForm("injuries", e.target.value)}
                                />

                                <div className="flex gap-3 pt-2">
                                    <Button type="submit" className="flex-1 gap-2">
                                        Gerar Plano Personalizado <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    ) : (
                        <Card variant="bordered" className="text-center py-16">
                            <Loader2 className="w-12 h-12 text-accent mx-auto mb-6 animate-spin" />
                            <h1 className="text-2xl font-bold mb-2">Criando seu Plano</h1>
                            <p className="text-muted">
                                {" "}
                                Nossa IA está criando seu programa de treinamento personalizado...
                            </p>
                        </Card>
                    )}
                </div>
            </div>
        </SignedIn>
    )
}
