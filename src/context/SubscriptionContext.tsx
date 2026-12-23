import { createContext, useContext, useEffect } from "react";
import { useState } from "react";

import type { Subscription } from "../types/subscription"

const STORAGE_KEY = "subtract_subscriptions";

type SubscriptionContextValue = {
    subscriptions: Subscription[];
    addSubscription: (data: Omit<Subscription, "id">) => void;
    updateSubscription: (updated: Subscription) => void;
    deleteSubscription: (id: string) => void;
    getSubscriptionById: (id: string) => Subscription | undefined;
}

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
    const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions));
    }, [subscriptions]);

    const addSubscription = (data: Omit<Subscription, "id">) => {
        const newSub: Subscription = { ...data, id: crypto.randomUUID() };
        setSubscriptions(prev => [...prev, newSub]);
    };

    const updateSubscription = (updated: Subscription) => {
        setSubscriptions(prev =>
            prev.map((sub) => sub.id === updated.id ? updated : sub)
        );
    };

    const deleteSubscription = (id: string) => {
        setSubscriptions((prev) => prev.filter((sub) => sub.id !== id));
    };

    const getSubscriptionById = (id: string) =>
        subscriptions.find((sub) => sub.id === id);

    return (
        <SubscriptionContext.Provider
            value={{
                subscriptions,
                addSubscription,
                updateSubscription,
                deleteSubscription,
                getSubscriptionById
            }}
        >
            {children}
        </SubscriptionContext.Provider>
    );
}

export function useSubscriptions() {
    const ctx = useContext(SubscriptionContext);
    if (!ctx) throw new Error("useSubscriptions must be used inside SubscriptionProvider");
    return ctx;
}