import React from 'react';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';
import { messages, portalFeatures, portalPreview, portalUrl, whatsappLink } from '../data/site';

const { months, certificates } = portalPreview;
const maxLiters = Math.max(...months.map((month) => month.liters));
const totalLiters = months.reduce((sum, month) => sum + month.liters, 0);

// Prévia do painel do cliente, com dados de exemplo.
const PortalMockup = () => (
    <figure className="mock">
        <div className="mock__window" aria-hidden="true">
            <div className="mock__head">
                <img src="/LogoSimbolo.svg" alt="" width="60" height="57" />
                <div>
                    <strong>Olá, Restaurante Exemplo</strong>
                    <span>Resumo dos últimos 6 meses</span>
                </div>
            </div>

            <div className="mock__kpis">
                <div>
                    <span>Óleo coletado</span>
                    <strong>{totalLiters} L</strong>
                </div>
                <div>
                    <span>Coletas</span>
                    <strong>{months.length}</strong>
                </div>
                <div>
                    <span>Certificados</span>
                    <strong>{months.length}</strong>
                </div>
            </div>

            <div className="mock__chart">
                <span>Litros por mês</span>
                <div className="bars">
                    {months.map(({ label, liters }) => (
                        <div key={label} className="bars__item">
                            <span className="bars__bar" style={{ '--size': `${(liters / maxLiters) * 100}%` }} />
                            <span className="bars__label">{label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <ul className="mock__list">
                {certificates.map(({ number, date, liters }) => (
                    <li key={number}>
                        <span>
                            <strong>{number}</strong>
                            {date} · {liters} L
                        </span>
                        <span className="mock__badge">
                            <FiDownload />
                            Certificado
                        </span>
                    </li>
                ))}
            </ul>
        </div>
        <figcaption>Imagem ilustrativa</figcaption>
    </figure>
);

const Portal = () => (
    <section id="portal" className="section section--dark" aria-labelledby="portal-titulo">
        <div className="container split">
            <div className="split__content">
                <SectionTitle
                    id="portal-titulo"
                    eyebrow="Portal do Cliente"
                    title="Tudo da sua coleta."
                    accent="Em um só lugar."
                    lead="Cada coleta é registrada no nosso sistema e aparece no seu Portal, no celular ou no computador."
                />

                <ul className="features">
                    {portalFeatures.map(({ title, text }) => (
                        <li key={title}>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </li>
                    ))}
                </ul>

                <div className="actions">
                    <a className="btn btn--light" href={portalUrl} target="_blank" rel="noopener">
                        Acessar o Portal
                        <FiArrowRight aria-hidden="true" />
                    </a>
                    <a
                        className="link-arrow"
                        href={whatsappLink(messages.portal)}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Solicitar acesso
                        <FiArrowRight aria-hidden="true" />
                    </a>
                </div>
            </div>

            <PortalMockup />
        </div>
    </section>
);

export default Portal;
