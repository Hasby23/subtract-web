import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router"
import { X } from "lucide-react"

import { useSubscriptions } from "../context/SubscriptionContext"
import type { BillingCycle, Category } from "../types/subscription"
import { getDefaultDate } from "../utils/date"
import { CATEGORY_BORDER_COLORS, CATEGORY_ICONS, CATEGORY_SOFT_COLORS } from "../utils/categories"


export default function Upsert() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { getSubscriptionById, addSubscription, updateSubscription, deleteSubscription } = useSubscriptions();

    const [name, setName] = useState("");
    const [category, setCategory] = useState<Category>("Entertainment");
    const [price, setPrice] = useState("");
    const [date, setDate] = useState(getDefaultDate());
    const [cycle, setCycle] = useState<BillingCycle>("Monthly");

    useEffect(() => {
        if (id) {
            const existing = getSubscriptionById(id);
            if (existing) {
                setName(existing.name);
                setCategory(existing.category);
                setPrice(existing.price.toString());
                setDate(existing.nextRenewalDate);
                setCycle(existing.cycle);
            }
        }
        else {
            setName("");
            setCategory("Entertainment");
            setPrice("");
            setDate(getDefaultDate());
            setCycle("Monthly");
        }
    }, [id, getSubscriptionById])

    const goBack = () => {
        if (window.history.state?.idx > 0) {
            navigate(-1);
        } else {
            navigate("/dashboard");
        }
    };

    const handleSubmit = () => {
        if (!name.trim() || !price || !date) return;

        const payload = {
            name: name.trim(),
            category,
            price: Number(price),
            cycle,
            nextRenewalDate: date,
        };

        if (id) {
            updateSubscription({ id, ...payload });
        } else {
            addSubscription(payload);
        }

        goBack();
    };

    const handleDelete = () => {
        if (!id) return;
        deleteSubscription(id);
        goBack();
    };

    const billingCycle: BillingCycle[] = [
        "Monthly",
        "Yearly",
    ]

    const categoryList: Category[] = [
        "Entertainment",
        "Productivity",
        "Health",
        "Others"
    ]

    return (
        <main className="flex-1 min-w-0 min-h-screen bg-blue-200 px-6 py-6">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">

                {/* Header */}
                <div className="flex flex-row items-center gap-2">
                    <div className="font-bold text-2xl ">
                        {id ? "Edit Subscription" : "Add New Subscription"}
                    </div>
                    <button
                        type="button"
                        onClick={goBack}
                        aria-label="Close"
                        className="ml-auto cursor-pointer rounded-xl p-2 text-gray-600 transition-colors hover:bg-blue-100 hover:text-gray-900"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                {/* Service Name */}
                <div className="flex flex-col gap-1">
                    <div>Service Name</div>
                    <div className="flex items-center gap-2 rounded-xl px-4 py-4 bg-blue-100 focus-within:ring-1 focus-within:ring-blue-400">
                        <input type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="e.g. Netflix"
                            className="w-full bg-transparent outline-none"
                        />
                    </div>
                </div>

                {/* Price */}
                <div className="flex flex-col gap-1">
                    <div>Price</div>
                    <div className="flex items-center gap-2 rounded-xl px-4 py-4 bg-blue-100 focus-within:ring-1 focus-within:ring-blue-400">
                        <span>Rp.</span>
                        <input type="number"
                            value={price}
                            onChange={e => setPrice(e.target.value)}
                            placeholder="0.00"
                            className="w-full bg-transparent outline-none"
                        />
                    </div>
                </div>

                {/* Billing Cycle */}
                <div className="flex flex-col gap-1">
                    <div>Billing Cycle</div>
                    <div className="flex flex-row gap-2">
                        {billingCycle.map((cycleType, index) => {
                            const isChosen = cycle === cycleType;
                            return <button
                                key={index}
                                onClick={() => setCycle(cycleType)}
                                className={`flex-1 cursor-pointer justify-center px-4 py-2 rounded-lg ${isChosen ? 'bg-blue-700 text-white' : 'bg-blue-100'}`}>
                                {cycleType}
                            </button>
                        })}
                    </div>
                </div>

                {/* Category */}
                <div className="flex flex-col gap-1">
                    <div>Category</div>
                    <div className="flex flex-wrap gap-2">
                        {categoryList.map((categoryType) => {
                            const isChosen = category === categoryType;
                            const Icon = CATEGORY_ICONS[categoryType];

                            return (
                                <button
                                    key={categoryType}
                                    type="button"
                                    onClick={() => setCategory(categoryType)}
                                    className={`flex items-center gap-2 cursor-pointer px-4 py-2 rounded-lg border transition-colors ${isChosen
                                        ? `${CATEGORY_SOFT_COLORS[categoryType]} ${CATEGORY_BORDER_COLORS[categoryType]} font-medium`
                                        : 'bg-blue-100 border-transparent text-gray-700 hover:bg-blue-50'
                                        }`}
                                >
                                    <Icon className="size-4" />
                                    <span>{categoryType}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Next Renewal Date */}
                <div className="flex flex-col gap-1">
                    <div>Next Renewal Date</div>
                    <div className="flex items-center gap-2 rounded-xl px-4 py-4 bg-blue-100 focus-within:ring-1 focus-within:ring-blue-400">
                        <input type="date"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                            className="w-full bg-transparent outline-none"
                        />
                    </div>
                </div>

                {/* Submit */}
                <button
                    type="button"
                    onClick={handleSubmit}
                    className="w-full cursor-pointer justify-center px-4 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800">
                    {id ? 'Save Changes' : 'Add Subscription'}
                </button>

                {/* Delete Subscription */}
                {id && <button
                    type="button"
                    onClick={handleDelete}
                    className="w-full cursor-pointer justify-center px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600">
                    Delete Subscription
                </button>}
            </div>
        </main>
    )
}