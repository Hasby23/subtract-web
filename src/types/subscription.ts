
export type BillingCycle = "Monthly" | "Yearly";

export type Category = "Entertainment" | "Productivity" | "Health" | "Others";

export type Subscription = {
    id: string;
    name: string;
    category: Category;
    price: number;
    cycle: BillingCycle;
    nextRenewalDate: string;
}