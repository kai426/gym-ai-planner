import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "../components/ui/Button";
import { features } from "../components/utils";
import { Card } from "../components/ui/Card";

export default function Home() {
    const { user, isLoading } = useAuth();

    if (user && !isLoading) {
        return <Navigate to="/profile" replace />;
    }
    return (
        <div className="min-h-screen">
            {/* HERO */}
            <section className="relative pt-32 pb-20 px-6 overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-b from-accent/5 via-transparent to-transparent" />
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-200 h-200 bg-accent/10 rounded-full blur-3xl" />

                <div className="relative max-w-6xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border mb-8">
                        <Zap className="w-4 h-4 text-accent" />
                        <span className="text-sm text-muted">
                            Planos de treino personalizados com IA
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                        Seu Plano de Treino
                        <br />
                        <span className="text-accent">Perfeito</span> em
                        Segundos
                    </h1>

                    <p className="text-xl text-muted max-w-2xl mx-auto mb-10">
                        Pare de adivinhar. Obtenha um programa de treino personalizado criado pela IA, adaptado aos seus objetivos, experiência e agenda.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/onboarding">
                            <Button size="lg" className="gap-2">
                                Vamos Começar
                                <ArrowRight className="w-5 h-5" />
                            </Button>
                        </Link>
                        <Link to="/onboarding">
                            <Button variant="secondary" size="lg">
                                Entrar
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que escolher o GymAI?</h2>
                        <p className="text-muted text-lg max-w-2xl mx-auto">
                            Combinamos expertise em fitness com IA para criar programas que realmente funcionam para você.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature) => (
                            <Card
                                key={feature.title}
                                variant="bordered"
                                className="group hover:border-accent/50 transition-colors"
                            >
                                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                                    <feature.icon className="w-6 h-6 text-accent" />
                                </div>
                                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                                <p className="text-muted text-sm">{feature.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};
