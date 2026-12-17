import { useParams } from "react-router";
import BackButton from "../components/BackButton";
import DataState from "../components/DataState";
import LaunchDetails from "../components/LaunchDetails";
import { useLaunch } from "../hooks/useLaunch";
import NotFoundPage from "./NotFoundPage";

function LaunchPage() {
    const { id } = useParams();
    const { launch, loading, error, notFound } = useLaunch(id);

    if (notFound) {
        return <NotFoundPage title="Запуск не знайдено" />;
    }

    return (
        <section className="card">
            <BackButton />
            <DataState loading={loading} error={error} isEmpty={!launch}>
                <LaunchDetails launch={launch} />
            </DataState>
        </section>
    );
}

export default LaunchPage;
