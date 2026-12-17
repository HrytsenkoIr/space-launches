export class HttpError extends Error {
    constructor(status) {
        super(`HTTP ${status}`);
        this.name = "HttpError";
        this.status = status;
    }
}

const messagesByStatus = {
    404: "Запис не знайдено.",
    429: "Перевищено ліміт запитів до Launch Library API. Спробуйте трохи пізніше.",
};

export function getErrorMessage(error) {
    if (error instanceof HttpError) {
        return messagesByStatus[error.status] ?? `Сервер повернув помилку (${error.status}).`;
    }
    return "Не вдалося з'єднатися з API. Перевірте підключення до інтернету.";
}
