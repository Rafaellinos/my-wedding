export const WEDDING_DATE = new Date("2023-10-21T18:30:00-03:00");

// Data do n-ésimo aniversário de casamento (mesmo dia/mês/hora).
export const anniversaryDate = (years) => {
    const d = new Date(WEDDING_DATE);
    d.setFullYear(WEDDING_DATE.getFullYear() + years);
    return d;
};

// Anos completos de casados em `now`.
export const completedYears = (now = new Date()) => {
    let years = now.getFullYear() - WEDDING_DATE.getFullYear();
    if (anniversaryDate(years) > now) years -= 1;
    return Math.max(years, 0);
};

// Tempo de casados quebrado em anos, dias, horas e minutos.
export const elapsedSinceWedding = (now = new Date()) => {
    const years = completedYears(now);
    const rest = Math.max(now - anniversaryDate(years), 0);
    const totalMinutes = Math.floor(rest / 60000);
    return {
        years,
        days: Math.floor(totalMinutes / 1440),
        hours: Math.floor(totalMinutes / 60) % 24,
        minutes: totalMinutes % 60,
    };
};
