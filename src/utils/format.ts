// src/utils/format.ts

const idrFormatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0, // rounds automatically, no ",00"
});

const displayDateFormatter = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
});

const monthYearFormatter = new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
});

export function formatIDR(amount: number): string {
    return idrFormatter.format(amount); // e.g. "Rp 1.000.000"
}

export function formatDisplayDate(dateStr: string): string {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-").map(Number);
    if (!year || !month || !day) return dateStr;
    return displayDateFormatter.format(new Date(year, month - 1, day)); // e.g. "23 Dec 2026"
}

export function formatMonthYear(date: Date = new Date()): string {
    return monthYearFormatter.format(date); // e.g. "Dec 2026"
}