import { useRouteError } from "react-router";
import BackButton from "../components/BackButton";

function ErrorPage() {
    const error = useRouteError();

    return (
        <section className="card message-page">
            <BackButton />
            <h2>Щось пішло не так</h2>
            <p className="state--error">{error instanceof Error ? error.message : "Невідома помилка."}</p>
        </section>
    );
}

export default ErrorPage;
