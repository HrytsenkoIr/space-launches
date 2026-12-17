export const MOCK_AGENCIES = [
    { id: 121, name: "SpaceX" },
    { id: 147, name: "Rocket Lab" },
    { id: 88, name: "China Aerospace Science and Technology Corporation" },
];

export const MOCK_LAUNCHES = [
    {
        id: "mock-1",
        name: "Falcon 9 Block 5 | Starlink Group 10-2",
        agency: MOCK_AGENCIES[0],
        status: "Go for Launch",
        net: new Date("2026-12-12T10:00:00Z"),
        netPrecision: "MIN",
    },
    {
        id: "mock-2",
        name: "Electron | BlackSky Gen-3 6",
        agency: MOCK_AGENCIES[1],
        status: "Go for Launch",
        net: new Date("2026-12-14T07:30:00Z"),
        netPrecision: "MIN",
    },
    {
        id: "mock-3",
        name: "Long March 2D | Shijian 24",
        agency: MOCK_AGENCIES[2],
        status: "To Be Confirmed",
        net: new Date("2026-12-16T03:15:00Z"),
        netPrecision: "HR",
    },
    {
        id: "mock-4",
        name: "Falcon 9 Block 5 | NROL-53",
        agency: MOCK_AGENCIES[0],
        status: "To Be Determined",
        net: new Date("2026-12-01T00:00:00Z"),
        netPrecision: "M",
    },
];
