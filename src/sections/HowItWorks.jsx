import React from 'react';
import SectionTitle from '../components/SectionTitle';
import WhatsAppButton from '../components/WhatsAppButton';
import { howItWorks } from '../data/site';

const HowItWorks = () => (
    <section id="como-funciona" className="section" aria-labelledby="como-funciona-titulo">
        <div className="container split">
            <div className="split__content">
                <SectionTitle
                    id="como-funciona-titulo"
                    eyebrow="Como funciona"
                    title="A coleta de óleo usado"
                    accent="em quatro passos."
                />

                <ol className="steps">
                    {howItWorks.map(({ title, text }, index) => (
                        <li key={title}>
                            <span className="steps__number" aria-hidden="true">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </li>
                    ))}
                </ol>

                <WhatsAppButton>Agendar a primeira coleta</WhatsAppButton>
            </div>

            <figure className="split__media video">
                <video
                    src="/god-coleta.mp4"
                    poster="/god-coleta-poster.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label="Vídeo da equipe Godzilla realizando uma coleta de óleo"
                />
            </figure>
        </div>
    </section>
);

export default HowItWorks;
