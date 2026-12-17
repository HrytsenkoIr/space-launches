import { useMemo, useState } from "react";
import { sortItems } from "../utils/sort";

export function useSort(items, columns, initialSort) {
    const [sort, setSort] = useState(initialSort);

    const sortedItems = useMemo(() => {
        const column = columns.find(({ key }) => key === sort.key);
        return sortItems(items, column, sort.direction);
    }, [items, columns, sort]);

    const toggleSort = (key) => {
        setSort((current) =>
            current.key === key
                ? { key, direction: current.direction === "asc" ? "desc" : "asc" }
                : { key, direction: "asc" },
        );
    };

    return { sortedItems, sort, toggleSort };
}
