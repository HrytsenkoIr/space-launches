import { formatValue } from "../utils/format";

const sortIndicators = { asc: "▲", desc: "▼" };
const ariaSortValues = { asc: "ascending", desc: "descending" };

function LaunchTable({ columns, items, sort, onSort }) {
    return (
        <div className="table-wrapper">
            <table className="table">
                <thead>
                    <tr>
                        {columns.map((column) => {
                            const isSorted = column.key === sort.key;

                            return (
                                <th key={column.key} scope="col" aria-sort={isSorted ? ariaSortValues[sort.direction] : "none"}>
                                    <button type="button" className="table__sort" onClick={() => onSort(column.key)}>
                                        {column.label}
                                        <span className="table__indicator">{isSorted ? sortIndicators[sort.direction] : ""}</span>
                                    </button>
                                </th>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item.id}>
                            {columns.map((column) => (
                                <td key={column.key}>
                                    {column.format
                                        ? column.format(item)
                                        : formatValue(column.type, column.getValue(item))}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default LaunchTable;
