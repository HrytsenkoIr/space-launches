const textCollator = new Intl.Collator("uk", { numeric: true, sensitivity: "base" });

const comparators = {
    text: (a, b) => textCollator.compare(a, b),
    number: (a, b) => a - b,
    date: (a, b) => a.getTime() - b.getTime(),
};

const isMissing = (value) => value === null || value === undefined;

export function sortItems(items, column, direction) {
    const compare = comparators[column.type];
    const factor = direction === "asc" ? 1 : -1;

    return items.toSorted((a, b) => {
        const first = column.getValue(a);
        const second = column.getValue(b);

        if (isMissing(first) || isMissing(second)) {
            return Number(isMissing(first)) - Number(isMissing(second));
        }
        return compare(first, second) * factor;
    });
}
