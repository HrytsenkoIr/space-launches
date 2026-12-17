import { formatLaunchDate } from "../utils/format";

export const LAUNCH_COLUMNS = [
    { key: "name", label: "Місія", type: "text", getValue: (launch) => launch.name },
    { key: "agency", label: "Провайдер", type: "text", getValue: (launch) => launch.agency?.name },
    { key: "rocket", label: "Ракета", type: "text", getValue: (launch) => launch.rocket },
    { key: "orbit", label: "Орбіта", type: "text", getValue: (launch) => launch.orbit },
    { key: "status", label: "Статус", type: "text", getValue: (launch) => launch.status },
    {
        key: "net",
        label: "Дата (NET)",
        type: "date",
        getValue: (launch) => launch.net,
        format: (launch) => formatLaunchDate(launch.net, launch.netPrecision),
    },
    {
        key: "padLaunchCount",
        label: "Запусків зі столу",
        type: "number",
        getValue: (launch) => launch.padLaunchCount,
    },
];

export const DEFAULT_SORT = { key: "net", direction: "asc" };
