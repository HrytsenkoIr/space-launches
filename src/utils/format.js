const dateTimeFormat = new Intl.DateTimeFormat("uk-UA", { dateStyle: "medium", timeStyle: "short" });
const dateFormat = new Intl.DateTimeFormat("uk-UA", { dateStyle: "medium" });
const monthFormat = new Intl.DateTimeFormat("uk-UA", { month: "long", year: "numeric", timeZone: "UTC" });
const yearFormat = new Intl.DateTimeFormat("uk-UA", { year: "numeric", timeZone: "UTC" });
const numberFormat = new Intl.NumberFormat("uk-UA");
const percentFormat = new Intl.NumberFormat("uk-UA", { style: "percent", maximumFractionDigits: 0 });
const changeFormat = new Intl.NumberFormat("uk-UA", {
    style: "percent",
    maximumFractionDigits: 1,
    signDisplay: "exceptZero",
});

export const EMPTY_VALUE = "—";

const TIME_PRECISIONS = new Set(["SEC", "MIN", "HR"]);
const MONTH_PRECISION = "M";
const YEAR_PRECISION_PATTERN = /^(Q\d|H\d|Y|FY.*)$/;

function getDateFormat(precision) {
    if (!precision || TIME_PRECISIONS.has(precision)) {
        return dateTimeFormat;
    }
    if (precision === MONTH_PRECISION) {
        return monthFormat;
    }
    if (YEAR_PRECISION_PATTERN.test(precision)) {
        return yearFormat;
    }
    return dateFormat;
}

export function formatLaunchDate(date, precision) {
    return date ? getDateFormat(precision).format(date) : EMPTY_VALUE;
}

export const formatNumber = (value) => numberFormat.format(value);

export const formatPercent = (ratio) => percentFormat.format(ratio);

export const formatChange = (ratio) => changeFormat.format(ratio);

const formattersByType = {
    text: (value) => value,
    number: formatNumber,
    date: (date) => dateTimeFormat.format(date),
    percent: formatPercent,
    boolean: (value) => (value ? "Так" : "Ні"),
};

export function formatValue(type, value) {
    if (value === null || value === undefined || value === "") {
        return EMPTY_VALUE;
    }
    return formattersByType[type](value);
}
