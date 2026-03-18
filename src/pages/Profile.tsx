import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../components/utils";
import { Button } from "../components/ui/Button";
import { Calendar, Dumbbell, RefreshCcw, Target, TrendingUp } from "lucide-react";
import { Card } from "../components/ui/Card";
import { PlanDisplay } from "../components/plan/PlanDisplay";
import { ProfileSkeleton } from "../components/SkeletonLoader";

export default function Profile() {
    const { user, isLoading, plan, generatePlan } = useAuth();
    const [isGenerating, setIsGenerating] = useState(false);

    if (!user && !isLoading) {
        return <Navigate to="/auth/sign-in" replace />
    }

    if (!plan) {
        return <Navigate to="/onboarding" replace />
    }

    return (
        <div className="min-h-screen pt-24 pb-12 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-1">Seu Plano de Treino</h1>
                        <p className="text-muted">
                            Versão {plan.version} • Criado em {formatDate(plan.createdAt)}
                        </p>
                    </div>

                    <Button
                        variant="secondary"
                        className="gap-2"
                        disabled={isGenerating}
                        onClick={async () => {
                            setIsGenerating(true);
                            try {
                                await generatePlan();
                            } finally {
                                setIsGenerating(false);
                            }
                        }}
                    >
                        <RefreshCcw className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`} />
                        {isGenerating ? "Gerando..." : "Regenerar Plano"}
                    </Button>
                </div>

                {isGenerating ? <ProfileSkeleton /> : (
                    <>
                        <div className="grid md:grid-cols-4 gap-4 mb-8">
                            <Card variant="bordered" className="flex items-center gap-3">
                                <div className="w-10 h-10 flex items-center justify-center">
                                    <Target className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted">Objetivo</p>
                                    <p className="font-medium text-sm">{plan.overview.goal}</p>
                                </div>
                            </Card>

                            <Card variant="bordered" className="flex items-center gap-3">
                                <div className="w-10 h-10 flex items-center justify-center">
                                    <Calendar className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted">Frequência</p>
                                    <p className="font-medium text-sm">{plan.overview.frequency}</p>
                                </div>
                            </Card>

                            <Card variant="bordered" className="flex items-center gap-3">
                                <div className="w-10 h-10 flex items-center justify-center">
                                    <Dumbbell className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted">Divisão</p>
                                    <p className="font-medium text-sm">{plan.overview.split}</p>
                                </div>
                            </Card>

                            <Card variant="bordered" className="flex items-center gap-3">
                                <div className="w-10 h-10 flex items-center justify-center">
                                    <TrendingUp className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted">Versão</p>
                                    <p className="font-medium text-sm">{plan.version}</p>
                                </div>
                            </Card>
                        </div>

                        {/* Notas */}
                        <Card variant="bordered" className="mb-8">
                            <h2 className="font-semibold text-lg mb-2">Programa</h2>
                            <p className="text-muted text-sm leading-relaxed">
                                {plan.overview.notes}
                            </p>
                        </Card>

                        <h2 className="font-semibold text-xl mb-4">Plano Semanal</h2>
                        <PlanDisplay weeklySchedule={plan.weeklySchedule} />

                        <Card variant="bordered" className="mb-8">
                            <h2 className="font-semibold text-lg mb-2">Estratégia de Progresso</h2>
                            <p className="text-muted text-sm leading-relaxed">
                                {plan.progression}
                            </p>
                        </Card>
                    </>
                )}
            </div>
        </div>
    )
}
