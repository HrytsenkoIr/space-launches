import { formatLaunchDate, formatValue } from "../utils/format";

function LaunchDetails({ launch }) {
    const fields = [
        { label: "Статус", type: "text", value: launch.status },
        { label: "Провайдер", type: "text", value: launch.agency?.name },
        { label: "Тип провайдера", type: "text", value: launch.agencyType },
        { label: "Ракета", type: "text", value: launch.rocketFullName },
        { label: "Тип місії", type: "text", value: launch.missionType },
        { label: "Орбіта", type: "text", value: launch.orbitName },
        { label: "Дата (NET)", type: "text", value: formatLaunchDate(launch.net, launch.netPrecision) },
        { label: "Вікно запуску з", type: "text", value: formatLaunchDate(launch.windowStart, launch.netPrecision) },
        { label: "Вікно запуску до", type: "text", value: formatLaunchDate(launch.windowEnd, launch.netPrecision) },
        { label: "Стартовий стіл", type: "text", value: launch.padName },
        { label: "Космодром", type: "text", value: launch.locationName },
        { label: "Запусків з цього столу", type: "number", value: launch.padLaunchCount },
        { label: "Ймовірність сприятливої погоди", type: "percent", value: launch.probability },
        { label: "Пряма трансляція", type: "boolean", value: launch.webcastLive },
    ];

    return (
        <article className="launch-details">
            <div className="launch-details__info">
                <h2>{launch.name}</h2>
                {launch.statusDescription && <p className="muted">{launch.statusDescription}</p>}

                <dl className="details-grid">
                    {fields.map((field) => (
                        <div key={field.label} className="details-grid__item">
                            <dt>{field.label}</dt>
                            <dd>{formatValue(field.type, field.value)}</dd>
                        </div>
                    ))}
                </dl>

                <h3>Опис місії</h3>
                <p>{formatValue("text", launch.missionDescription)}</p>
            </div>

            {launch.image && <img className="launch-details__image" src={launch.image} alt={launch.name} />}
        </article>
    );
}

export default LaunchDetails;
