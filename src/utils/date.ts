function formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // JS months are 0-11
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function getDefaultDate(): string {
    const d = new Date();
    d.setMonth(d.getMonth() + 1);
    return formatDate(d);
}

export { formatDate, getDefaultDate };