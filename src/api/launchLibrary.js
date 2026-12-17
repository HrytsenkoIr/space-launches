const API_URL = "https://ll.thespacedevs.com/2.2.0";

const FINAL_STATUSES = new Set(["Success", "Failure", "Partial Failure"]);
const UNKNOWN_ORBIT = "N/A";

export function buildLaunchesUrl({ period, search, limit }) {
    const params = new URLSearchParams({ limit: String(limit) });
    if (search) {
        params.set("search", search);
    }
    return `${API_URL}/launch/${period}/?${params}`;
}

export function buildLaunchUrl(id) {
    return `${API_URL}/launch/${id}/`;
}

export function buildLaunchCountUrl({ from, to }) {
    const params = new URLSearchParams({
        limit: "1",
        mode: "list",
        net__gte: from.toISOString(),
        net__lt: to.toISOString(),
    });
    return `${API_URL}/launch/?${params}`;
}

function toAgency(provider) {
    return provider ? { id: provider.id, name: provider.name } : null;
}

function toOrbit(orbit) {
    return orbit && orbit.abbrev !== UNKNOWN_ORBIT ? orbit : null;
}

function toDate(value) {
    return value ? new Date(value) : null;
}

export function toLaunchRow(launch) {
    return {
        id: launch.id,
        name: launch.name,
        agency: toAgency(launch.launch_service_provider),
        rocket: launch.rocket?.configuration?.name ?? null,
        orbit: toOrbit(launch.mission?.orbit)?.abbrev ?? null,
        status: launch.status?.name ?? null,
        isFinished: FINAL_STATUSES.has(launch.status?.abbrev),
        net: toDate(launch.net),
        netPrecision: launch.net_precision?.abbrev ?? null,
        padLaunchCount: launch.pad?.total_launch_count ?? null,
    };
}

export function toLaunchDetails(launch) {
    return {
        ...toLaunchRow(launch),
        statusDescription: launch.status?.description ?? null,
        rocketFullName: launch.rocket?.configuration?.full_name ?? null,
        agencyType: launch.launch_service_provider?.type ?? null,
        missionType: launch.mission?.type ?? null,
        missionDescription: launch.mission?.description ?? null,
        orbitName: toOrbit(launch.mission?.orbit)?.name ?? null,
        padName: launch.pad?.name ?? null,
        locationName: launch.pad?.location?.name ?? null,
        windowStart: toDate(launch.window_start),
        windowEnd: toDate(launch.window_end),
        probability: Number.isFinite(launch.probability) ? launch.probability / 100 : null,
        webcastLive: Boolean(launch.webcast_live),
        image: launch.image ?? null,
    };
}
