import { Link } from "react-router"
import { useSubscriptions } from "../context/SubscriptionContext"
import type { Category, BillingCycle } from "../types/subscription";
import { formatDisplayDate, formatIDR, formatMonthYear } from "../utils/format";
import { CATEGORY_ICONS, CATEGORY_COLORS, CATEGORY_SOFT_COLORS } from "../utils/categories"

type SubscriptionsCategorySummary = {
    category: Category;
    percentage: number;
    total: number;
    subCount: number;
}

const CATEGORIES: Category[] = ["Entertainment", "Productivity", "Health", "Others"];

const getMonthlyPrice = (price: number, cycle: BillingCycle) =>
    cycle === "Yearly" ? price / 12 : price;

export default function Dashboard() {
    const { subscriptions } = useSubscriptions();

    // Hero Total Amount
    const totalMonthlySpend = subscriptions.reduce(
        (sum, item) => sum + getMonthlyPrice(item.price, item.cycle),
        0
    );
    const projectedYearlySpend = totalMonthlySpend * 12;

    // Spend by Category
    const categorySummaries: SubscriptionsCategorySummary[] = CATEGORIES.map((category) => {
        const items = subscriptions.filter((item) => item.category === category);
        const total = items.reduce(
            (sum, item) => sum + getMonthlyPrice(item.price, item.cycle),
            0
        );
        const percentage = totalMonthlySpend > 0
            ? Math.round((total / totalMonthlySpend) * 100)
            : 0;

        return {
            category,
            total,
            subCount: items.length,
            percentage,
        };
    });

    return (
        <main className="flex-1 min-w-0 min-h-screen bg-blue-200 px-6 py-6">
            <div className="flex flex-col mx-auto w-full max-w-3xl gap-4">

                {/* Hero */}
                <div className="flex flex-col gap-2 pt-4 rounded-2xl bg-purple-900">
                    <div className="px-4">
                        <div className="flex gap-1 items-center text-sm px-2 py-1 w-fit rounded-xl bg-white/20">
                            <div>
                                {subscriptions.length > 0 ? <div className="rounded-full h-2 w-2 bg-emerald-500"></div> : <div className="rounded-full h-2 w-2 bg-red-500"></div>}
                            </div>
                            <div>
                                {subscriptions.length} Active {subscriptions.length === 1 ? "Subscription" : "Subscriptions"}
                            </div>
                        </div>
                        <div className="">
                            <div>Total Monthly Spend</div>
                        </div>
                        <div className="">
                            <div>{formatIDR(totalMonthlySpend)}</div>
                        </div>
                    </div>
                    <div className="rounded-b-2xl px-4 pb-1 bg-blue-600">
                        <div>Projected: {formatIDR(projectedYearlySpend)}/year</div>
                    </div>
                </div>

                {/* Spend by Category */}
                <div className="flex flex-col gap-1">
                    <div className="flex flex-row gap-2">
                        <div className="font-semibold">
                            Spend by Category
                        </div>
                        <div className="rounded-xl px-2 bg-blue-100">
                            {formatMonthYear()}
                        </div>
                        <Link
                            to="/subscriptions"
                            className="ml-auto cursor-pointer px-2 py-1 rounded-xl hover:bg-blue-300/30"
                        >
                            See Details
                        </Link>
                    </div>
                    <div className="flex h-3 w-full gap-1 overflow-hidden rounded-full bg-blue-100">
                        {categorySummaries
                            .filter((item) => item.percentage > 0)
                            .map((item) => (
                                <div
                                    key={item.category}
                                    style={{ width: `${item.percentage}%` }}
                                    title={`${item.category}: ${item.percentage}%`}
                                    className={`h-full rounded-full transition-all duration-300 ${CATEGORY_COLORS[item.category]}`}
                                />
                            ))}
                    </div>
                </div>

                {/* Spend by Category Grid */}
                <div className="grid grid-cols-2 gap-2">
                    {categorySummaries.filter((item) => item.percentage > 0).map((item) => {
                        const Icon = CATEGORY_ICONS[item.category];

                        return (
                            <div key={item.category}
                                className="flex flex-col gap-2 p-4 rounded-2xl bg-blue-100"
                            >
                                <div className="flex flex-row items-center">
                                    <Icon className={`size-9 p-2 rounded-xl ${CATEGORY_SOFT_COLORS[item.category]}`} />
                                    <div className={`flex items-center text-sm font-medium ml-auto px-2 py-1 rounded-xl ${CATEGORY_SOFT_COLORS[item.category]}`}>
                                        {item.percentage}%
                                    </div>
                                </div>
                                <div>{item.category}</div>
                                <div className="flex flex-auto">
                                    <div>{formatIDR(item.total)}</div>
                                    <div className="ml-auto text-sm">
                                        {item.subCount}
                                        {item.subCount === 1 ? ' Sub' : ' Subs'}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Upcoming Renewals Title */}
                <div className="flex font-semibold">
                    Upcoming Renewals
                </div>

                {/* Upcoming Renewals Cards */}
                <div className="flex flex-col gap-2 ">
                    {subscriptions.length === 0 ?
                        <div className="text-center text-gray-500">No subscription yet</div> :
                        subscriptions.map(item => {
                            const Icon = CATEGORY_ICONS[item.category];

                            return (
                                <Link
                                    key={item.id}
                                    to={`/upsert/${item.id}`}
                                    className="flex flex-row items-center p-4 gap-3 rounded-2xl bg-blue-100">
                                    <Icon className={`size-10 shrink-0 p-2.5 rounded-xl ${CATEGORY_SOFT_COLORS[item.category]}`} />
                                    <div className="flex flex-col">
                                        <div>{item.name}</div>
                                        <div className="flex flex-row gap-1">
                                            <div>{item.category}</div>
                                            <div>{'•'}</div>
                                            <div>{formatDisplayDate(item.nextRenewalDate)}</div>
                                        </div>
                                    </div>
                                    <div className="ml-auto flex flex-col items-end">
                                        <div>{formatIDR(item.price)}</div>
                                        <div>/{item.cycle}</div>
                                    </div>
                                </Link>
                            );
                        })}
                </div>
            </div>
        </main>
    )
}