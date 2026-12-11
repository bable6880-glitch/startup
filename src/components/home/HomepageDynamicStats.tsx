"use client";

import { useEffect, useState } from "react";

export type PlatformStats = {
    kitchens: number;
    meals: number;
    customers: number;
    orders: number;
    reviews: number;
    cities: number;
    cityCounts?: Record<string, number>;
};

export default function HomepageDynamicStats({ initialStats }: { initialStats?: PlatformStats | null }) {
    const [stats, setStats] = useState<PlatformStats | null>(initialStats ?? null);
    const [loading, setLoading] = useState(!initialStats);

    useEffect(() => {
        fetch("/api/stats")
            .then((res) => (res.ok ? res.json() : null))
            .then((json) => {
                if (json?.data) setStats(json.data);
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, []);

    const items = stats
        ? [
              { value: String(stats.kitchens), label: stats.kitchens === 1 ? "Kitchen" : "Kitchens" },
              { value: String(stats.cities), label: stats.cities === 1 ? "City with kitchens" : "Cities with kitchens" },
              { value: String(stats.reviews), label: stats.reviews === 1 ? "Review" : "Reviews" },
          ]
        : null;

    return (
        <div
            className="mt-10 flex flex-wrap justify-center gap-8 text-center animate-fade-in"
            style={{ animationDelay: "0.3s" }}
        >
            {loading ? (
                <>
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="min-w-[80px]">
                            <div className="mx-auto h-7 w-16 rounded-lg bg-primary-200/50 animate-pulse dark:bg-primary-800/30 mb-1" />
                            <div className="mx-auto h-4 w-24 rounded bg-neutral-200 animate-pulse dark:bg-neutral-700" />
                        </div>
                    ))}
                </>
            ) : items ? (
                items.map((item) => (
                    <div key={item.label}>
                        <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                            {item.value}
                        </p>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            {item.label}
                        </p>
                    </div>
                ))
            ) : null}
        </div>
    );
}
