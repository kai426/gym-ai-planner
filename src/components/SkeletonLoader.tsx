import { Card } from "./ui/Card";

function SkeletonBlock({ className = "" }: { className?: string }) {
    return (
        <div className={`bg-border rounded-lg animate-pulse ${className}`} />
    );
}

export function ProfileSkeleton() {
    return (
        <div className="animate-pulse">
            {/* Stat cards */}
            <div className="grid md:grid-cols-4 gap-4 mb-8">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Card key={i} variant="bordered" className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-border" />
                        <div className="flex-1 space-y-2">
                            <SkeletonBlock className="h-3 w-16" />
                            <SkeletonBlock className="h-4 w-24" />
                        </div>
                    </Card>
                ))}
            </div>

            {/* Notes card */}
            <Card variant="bordered" className="mb-8 space-y-3">
                <SkeletonBlock className="h-5 w-28 mb-4" />
                <SkeletonBlock className="h-3 w-full" />
                <SkeletonBlock className="h-3 w-5/6" />
                <SkeletonBlock className="h-3 w-4/6" />
            </Card>

            {/* Weekly plan title */}
            <SkeletonBlock className="h-6 w-40 mb-4" />

            {/* Day cards */}
            <div className="space-y-4 mb-8">
                {Array.from({ length: 3 }).map((_, i) => (
                    <Card key={i} variant="bordered" className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <SkeletonBlock className="h-5 w-32" />
                                <SkeletonBlock className="h-3 w-24" />
                            </div>
                            <SkeletonBlock className="h-4 w-24" />
                        </div>
                        {Array.from({ length: 4 }).map((_, j) => (
                            <div key={j} className="flex items-center gap-4">
                                <SkeletonBlock className="h-4 w-4" />
                                <SkeletonBlock className="h-4 flex-1" />
                                <SkeletonBlock className="h-4 w-16" />
                                <SkeletonBlock className="h-4 w-12" />
                                <SkeletonBlock className="h-8 w-8 rounded-lg" />
                            </div>
                        ))}
                    </Card>
                ))}
            </div>

            {/* Progression card */}
            <Card variant="bordered" className="space-y-3">
                <SkeletonBlock className="h-5 w-48 mb-4" />
                <SkeletonBlock className="h-3 w-full" />
                <SkeletonBlock className="h-3 w-5/6" />
                <SkeletonBlock className="h-3 w-3/4" />
            </Card>
        </div>
    );
}