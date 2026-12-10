import {useEffect, useState} from "react";
import {elapsedSinceWedding} from "../utils/wedding-date";

const plural = (n, one, many) => (n === 1 ? one : many);

const CountComponent = () => {
    const [elapsed, setElapsed] = useState(() => elapsedSinceWedding());

    useEffect(() => {
        // Só mostramos minutos: atualizar a cada 15s é suficiente.
        const interval = setInterval(() => setElapsed(elapsedSinceWedding()), 15000);
        return () => clearInterval(interval);
    }, []);

    const items = [
        {value: elapsed.years, label: plural(elapsed.years, "Ano", "Anos")},
        {value: elapsed.days, label: plural(elapsed.days, "Dia", "Dias")},
        {value: elapsed.hours, label: plural(elapsed.hours, "Hora", "Horas")},
        {value: elapsed.minutes, label: plural(elapsed.minutes, "Minuto", "Minutos")},
    ];

    return (
        <ul className="countdown main-title" aria-live="polite">
            {items.map(({value, label}) => (
                <li key={label.slice(0, 3)} className="countdown-item">
                    <span className="countdown-value">{value}</span>
                    <span className="countdown-label">{label}</span>
                </li>
            ))}
        </ul>
    );
};

export default CountComponent;
