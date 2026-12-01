import React from 'react';
import CountUp from '../components/CountUp';
import { clients, stats } from '../data/site';

// Números e logos de clientes, logo abaixo do topo.
const Stats = () => (
    <section className="stats" aria-label="A Godzilla em números">
        <div className="container">
            <dl className="stats__grid">
                {stats.map(({ label, text, ...count }) => (
                    <div key={label} className="stats__item">
                        <dt>{label}</dt>
                        <dd>{text ?? <CountUp {...count} />}</dd>
                    </div>
                ))}
            </dl>

            <div className="clients">
                <p className="clients__title">Comércios que coletam com a Godzilla</p>
                <ul className="clients__list">
                    {clients.map((logo, index) => (
                        <li key={logo}>
                            <img src={logo} alt={`Cliente da Godzilla Coleta de Óleo ${index + 1}`} loading="lazy" />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </section>
);

export default Stats;
