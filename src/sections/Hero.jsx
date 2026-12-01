import React from 'react';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import WhatsAppButton from '../components/WhatsAppButton';
import { audiences } from '../data/site';

const Hero = () => (
    <section id="topo" className="hero">
        <div className="container hero__grid">
            <div className="hero__content">
                <ul className="chips" aria-label="Para quem é">
                    {audiences.map((audience) => (
                        <li key={audience}>{audience}</li>
                    ))}
                </ul>

                <h1 className="hero__title">
                    Coleta de óleo de cozinha usado <span className="accent">simples do começo ao fim.</span>
                </h1>
                <p className="hero__lead">
                    Coletamos em até 48h em São Paulo, deixamos os recipientes e você escolhe como receber: crédito, Pix
                    ou produtos. Tudo acompanhado pelo Portal do Cliente.
                </p>

                <div className="hero__actions">
                    <WhatsAppButton>Agendar coleta</WhatsAppButton>
                    <a className="link-arrow" href="#portal">
                        Conhecer o Portal
                        <FiArrowRight aria-hidden="true" />
                    </a>
                </div>
            </div>

            <div className="hero__media">
                <img
                    className="hero__photo"
                    src="/hero-cozinha.jpg"
                    alt="Cesto de batatas fritas saindo da fritadeira em uma cozinha profissional"
                    width="1000"
                    height="1250"
                    fetchpriority="high"
                />

                <div className="float-card float-card--top" aria-hidden="true">
                    <span className="float-card__icon">
                        <FiCheck />
                    </span>
                    <div>
                        <strong>Coleta concluída</strong>
                        <span>150 L · certificado emitido</span>
                    </div>
                </div>

                <div className="float-card float-card--bottom" aria-hidden="true">
                    <span className="float-card__label">Crédito gerado</span>
                    <strong className="float-card__value">R$ 600</strong>
                    <span className="float-card__bar">
                        <span />
                    </span>
                </div>
            </div>
        </div>
    </section>
);

export default Hero;
