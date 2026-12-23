import { useState } from "react";
import { Link } from "react-router"

import { useSubscriptions } from "../context/SubscriptionContext"
import { formatDisplayDate, formatIDR } from "../utils/format";
import { CATEGORY_ICONS, CATEGORY_SOFT_COLORS } from "../utils/categories";

export default function Subscriptions() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const { subscriptions } = useSubscriptions();

    const filterList = [
        "All",
        "Entertainment",
        "Productivity",
        "Health",
        "Others"
    ]

    const filteredData = subscriptions.filter(
        (item) => filter === "All" || item.category === filter
    );

    return (
        <main className="flex-1 min-w-0 min-h-screen bg-blue-200 px-6 py-6">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">

                {/* Header */}
                <div className="flex flex-row items-center gap-2">
                    <div className="font-bold text-2xl ">
                        All Subscriptions
                    </div>
                    <div className="px-2 py-1.5 text-sm mr-auto rounded-xl bg-black text-white">
                        {subscriptions.length > 1 ? `${subscriptions.length} Actives` : `${subscriptions.length} Active`}
                    </div>
                </div>

                {/* Search Box */}
                <div className="flex items-center gap-2 rounded-xl px-4 py-4 bg-blue-100 focus-within:ring-1 focus-within:ring-blue-400">
                    <span>Icon</span>
                    <input type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search Subscriptions..."
                        className="w-full bg-transparent outline-none"
                    />
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-2">
                    {filterList.map(item => {
                        const isActive = item === filter

                        return <button
                            key={item}
                            onClick={() => setFilter(item)}
                            className={`px-3 py-1 text-sm rounded-xl ${isActive ? 'bg-blue-700 text-white' : 'bg-blue-100 text-gray-700'}`}>
                            {item}
                        </button>
                    })}
                </div>

                {/* Subscription Cards */}
                <div className="flex flex-col gap-2 ">
                    {filteredData.length === 0 ? (
                        <div className="m-auto">No Subscription match your filter</div>
                    ) : (
                        filteredData.map((item) => {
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
                        })
                    )}
                </div>
            </div>

        </main>
    )
}