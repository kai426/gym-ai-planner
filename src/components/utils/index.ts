import { Calendar, Clock, Sparkles, Target } from "lucide-react";

export const features = [
    {
        icon: Sparkles,
        title: "Planos com IA",
        description:
            "Receba um programa de treino personalizado de acordo com seus objetivos, experiência e disponibilidade.",
    },
    {
        icon: Target,
        title: "Focado em Objetivos",
        description:
            "Quer ganhar massa, perder gordura ou ficar mais forte — otimizamos tudo para o seu objetivo.",
    },
    {
        icon: Calendar,
        title: "Horários Flexíveis",
        description:
            "Planos que se adaptam ao seu estilo de vida. Treine 2 ou 6 dias — nos adaptamos a você.",
    },
    {
        icon: Clock,
        title: "Eficiência no Tempo",
        description:
            "Cada treino é desenvolvido para maximizar os resultados dentro do tempo disponível.",
    },
];

export const goalOptions = [
    { value: "bulk", label: "Ganho de Massa" },
    { value: "cut", label: "Perda de Peso" },
    { value: "recomp", label: "Recomposição Corporal" },
    { value: "strength", label: "Ganhar Força" },
    { value: "endurance", label: "Melhorar Resistência" },
];

export const experienceOptions = [
    { value: "beginner", label: "Iniciante (0-1 ano)" },
    { value: "intermediate", label: "Intermediário (1-3 anos)" },
    { value: "advanced", label: "Avançado (3+ anos)" },
];

export const daysOptions = [
    { value: "2", label: "2 dias/semana" },
    { value: "3", label: "3 dias/semana" },
    { value: "4", label: "4 dias/semana" },
    { value: "5", label: "5 dias/semana" },
    { value: "6", label: "6 dias/semana" },
];

export const sessionOptions = [
    { value: "30", label: "30 minutos" },
    { value: "45", label: "45 minutos" },
    { value: "60", label: "60 minutos" },
    { value: "90", label: "90 minutos" },
];

export const equipmentOptions = [
    { value: "full_gym", label: "Academia Completa" },
    { value: "home", label: "Treino em Casa" },
    { value: "dumbbells", label: "Apenas Halteres" },
];

export const splitOptions = [
    { value: "full_body", label: "Corpo Inteiro" },
    { value: "upper_lower", label: "Parte Superior/Inferior" },
    { value: "ppl", label: "Push/Pull/Legs" },
    { value: "custom", label: "Deixe a IA Decidir" },
];

export const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
    });
};