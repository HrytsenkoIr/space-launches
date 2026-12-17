import { formatChange } from "../utils/format";

function KpiCard({ title, value, change = null, changeLabel = "" }) {
    const hasChange = Number.isFinite(change);

    return (
        <article className="card kpi-card">
            <p className="kpi-card__title">{title}</p>
            <p className="kpi-card__value">{value}</p>
            {hasChange && (
                <p className={change < 0 ? "kpi-card__change negative" : "kpi-card__change positive"}>
                    {formatChange(change)} {changeLabel}
                </p>
            )}
        </article>
    );
}

export default KpiCard;
