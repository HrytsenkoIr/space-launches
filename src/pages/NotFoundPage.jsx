import BackButton from "../components/BackButton";

function NotFoundPage({ title = "Сторінку не знайдено" }) {
    return (
        <section className="card message-page">
            <BackButton />
            <h2>{title}</h2>
            <p className="muted">Перевірте адресу або поверніться на попередню сторінку.</p>
        </section>
    );
}

export default NotFoundPage;
