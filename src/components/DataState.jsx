import { getErrorMessage } from "../api/errors";

function DataState({ loading, error, isEmpty, emptyText = "Даних немає.", children }) {
    if (loading) {
        return (
            <p className="state" role="status">
                Завантаження…
            </p>
        );
    }

    if (error) {
        return (
            <p className="state state--error" role="alert">
                {getErrorMessage(error)}
            </p>
        );
    }

    if (isEmpty) {
        return <p className="state">{emptyText}</p>;
    }

    return children;
}

export default DataState;
