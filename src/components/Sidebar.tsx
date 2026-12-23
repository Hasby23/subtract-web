import { Link, NavLink } from "react-router"
import { LayoutDashboard, CreditCard, Sun, Moon } from "lucide-react"

type SidebarProps = {
    darkMode: boolean;
    setDarkMode: (darkMode: boolean) => void;
}

export default function Sidebar({ darkMode, setDarkMode }: SidebarProps) {
    const routes = [
        {
            name: 'Dashboard',
            path: '/dashboard',
            icon: LayoutDashboard,
        },
        {
            name: 'Subscriptions',
            path: '/subscriptions',
            icon: CreditCard,
        }
    ]

    return (
        <div className="sticky top-0 shrink flex flex-col w-3xs gap-6 h-screen px-4 py-6 bg-blue-100">
            <div className="flex flex-row gap-3">
                <div className="">
                    Image
                </div>
                <div className="flex flex-col">
                    <div className="text-lg font-bold">
                        Subtract
                    </div>
                    <div className="text-xs">
                        Subscription Tracker
                    </div>
                </div>
            </div>
            <Link
                to="/upsert"
                className="flex gap-2 cursor-pointer justify-center font-semibold px-4 py-2 rounded-lg text-white bg-blue-700 hover:bg-blue-600">
                <span>
                    +
                </span>
                <span>
                    Add Subscription
                </span>
            </Link>
            <nav className="flex flex-col gap-2">
                {routes.map((route) => {
                    const Icon = route.icon;

                    return (
                        <NavLink
                            key={route.path}
                            to={route.path}
                            className={({ isActive }) =>
                                `flex items-center gap-2 cursor-pointer px-4 py-2 rounded-lg transition-colors ${isActive
                                    ? 'bg-blue-200 font-semibold'
                                    : 'hover:bg-blue-200'
                                }`
                            }
                        >
                            <Icon className="size-5" />
                            <span>{route.name}</span>
                        </NavLink>
                    );
                })}
            </nav>
            <button
                type="button"
                onClick={() => { setDarkMode(!darkMode) }}
                className="mt-auto flex items-center gap-2 cursor-pointer px-4 py-2 rounded-lg text-white bg-blue-700 hover:bg-blue-600">
                {darkMode ? (
                    <>
                        <Sun className="size-5" />
                        <span>Light Mode</span>
                    </>
                ) : (
                    <>
                        <Moon className="size-5" />
                        <span>Dark Mode</span>
                    </>
                )}
            </button>
        </div>
    )
}