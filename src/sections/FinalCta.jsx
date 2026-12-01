import React from 'react';
import WhatsAppButton from '../components/WhatsAppButton';

const FinalCta = () => (
    <section className="final-cta" aria-labelledby="cta-titulo">
        <div className="container final-cta__inner">
            <p className="eyebrow">Vamos começar?</p>
            <h2 id="cta-titulo">
                A primeira coleta <span className="accent">começa com uma mensagem.</span>
            </h2>
            <p className="final-cta__lead">Recipientes por nossa conta. Coleta em até 48h.</p>
            <WhatsAppButton variant="light">Agendar coleta</WhatsAppButton>
        </div>
    </section>
);

export default FinalCta;
