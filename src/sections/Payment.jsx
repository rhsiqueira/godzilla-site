import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { paymentOptions } from '../data/site';

const Payment = () => (
    <section id="formas-de-receber" className="section section--tint" aria-labelledby="receber-titulo">
        <div className="container">
            <SectionTitle
                id="receber-titulo"
                align="center"
                eyebrow="Formas de receber"
                title="Seu óleo usado"
                accent="vira valor."
                lead="A cada coleta, você escolhe como quer receber. E pode combinar as opções."
            />

            <ul className="options">
                {paymentOptions.map(({ id, value, title, text }) => (
                    <li key={id} id={id} className="option">
                        <p className="option__value">{value}</p>
                        <h3>{title}</h3>
                        <p>{text}</p>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default Payment;
