export const PERIOD_OPTIONS = [
    { value: "upcoming", label: "Майбутні" },
    { value: "previous", label: "Минулі" },
];

export const LIMIT_OPTIONS = [
    { value: 10, label: "10 записів" },
    { value: 25, label: "25 записів" },
    { value: 50, label: "50 записів" },
    { value: 100, label: "100 записів" },
];

export const DEFAULT_FILTERS = {
    search: "",
    period: "upcoming",
    limit: 25,
};

export const SEARCH_DEBOUNCE_MS = 400;
