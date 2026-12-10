import {useEffect, useState} from "react";
import {anniversaryDate, completedYears, WEDDING_DATE} from "../utils/wedding-date";

const BODAS = [
    {years: 1, name: "Papel", icon: "📜"},
    {years: 2, name: "Algodão", icon: "☁️"},
    {years: 3, name: "Couro", icon: "👜"},
    {years: 4, name: "Flores e Frutas", icon: "🌸"},
    {years: 5, name: "Madeira", icon: "🪵"},
    {years: 6, name: "Açúcar", icon: "🍬"},
    {years: 7, name: "Lã", icon: "🧶"},
    {years: 8, name: "Barro", icon: "🏺"},
    {years: 9, name: "Cerâmica", icon: "🍶"},
    {years: 10, name: "Estanho", icon: "🥫"},
    {years: 15, name: "Cristal", icon: "🔮"},
    {years: 20, name: "Porcelana", icon: "🫖"},
    {years: 25, name: "Prata", icon: "🥈"},
    {years: 30, name: "Pérola", icon: "🦪"},
    {years: 35, name: "Coral", icon: "🪸"},
    {years: 40, name: "Esmeralda", icon: "💚"},
    {years: 45, name: "Rubi", icon: "❤️"},
    {years: 50, name: "Ouro", icon: "🥇"},
    {years: 60, name: "Diamante", icon: "💎"},
];

const formatDate = (date) =>
    date.toLocaleDateString("pt-BR", {day: "2-digit", month: "short", year: "numeric"});

const BodasComponent = () => {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const interval = setInterval(() => setNow(new Date()), 60000);
        return () => clearInterval(interval);
    }, []);

    const years = completedYears(now);
    const unlocked = BODAS.filter((b) => b.years <= years).length;
    const next = BODAS.find((b) => b.years > years);

    const progressFor = (boda) => {
        const prev = BODAS[BODAS.indexOf(boda) - 1];
        const start = prev ? anniversaryDate(prev.years) : WEDDING_DATE;
        const end = anniversaryDate(boda.years);
        return Math.min(Math.max((now - start) / (end - start), 0), 1);
    };

    return (
        <section className="bodas" aria-labelledby="bodas-title">
            <header className="bodas-header main-title">
                <h3 id="bodas-title">Conquistas</h3>
                <span className="bodas-counter">{unlocked}/{BODAS.length} bodas desbloqueadas</span>
            </header>
            <ul className="bodas-list">
                {BODAS.map((boda) => {
                    const achieved = boda.years <= years;
                    const isNext = boda === next;
                    const date = anniversaryDate(boda.years);
                    const progress = isNext ? progressFor(boda) : 0;
                    const status = achieved ? "achieved" : isNext ? "next" : "locked";
                    return (
                        <li key={boda.years} className={`boda boda--${status}`}>
                            <span className="boda-icon" aria-hidden="true">
                                {achieved || isNext ? boda.icon : "🔒"}
                            </span>
                            <div className="boda-body">
                                <div className="boda-title">
                                    Bodas de {boda.name}
                                    <span className="boda-years">
                                        {boda.years} {boda.years === 1 ? "ano" : "anos"}
                                    </span>
                                </div>
                                <div className="boda-meta">
                                    {achieved && <>Desbloqueada em {formatDate(date)}</>}
                                    {isNext && <>Faltam {Math.ceil((date - now) / 86400000)} dias · {formatDate(date)}</>}
                                    {!achieved && !isNext && <>{formatDate(date)}</>}
                                </div>
                                {isNext && (
                                    <div
                                        className="boda-progress"
                                        role="progressbar"
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                        aria-valuenow={Math.round(progress * 100)}
                                    >
                                        <div className="boda-progress-bar" style={{width: `${progress * 100}%`}}/>
                                    </div>
                                )}
                            </div>
                            {achieved && <span className="boda-check" aria-label="Conquistada">✓</span>}
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};

export default BodasComponent;
