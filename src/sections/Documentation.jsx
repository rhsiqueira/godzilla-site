import React from 'react';
import { FiCheck } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';
import { compliance } from '../data/site';

// Certificado de exemplo, desenhado em HTML (sem dados reais).
const CertificateMockup = () => (
    <figure className="certificate">
        <div className="certificate__paper" aria-hidden="true">
            <div className="certificate__header">
                <img src="/LogoSimbolo.svg" alt="" width="60" height="57" />
                <div>
                    <strong>Certificado de destinação</strong>
                    <span>Nº GZ-2026-000123</span>
                </div>
            </div>
            <dl>
                <div>
                    <dt>Gerador</dt>
                    <dd>Restaurante Exemplo</dd>
                </div>
                <div>
                    <dt>Resíduo</dt>
                    <dd>Óleo vegetal usado</dd>
                </div>
                <div>
                    <dt>Volume</dt>
                    <dd>150 litros</dd>
                </div>
                <div>
                    <dt>Transportador</dt>
                    <dd>Godzilla Coleta de Óleo</dd>
                </div>
            </dl>
            <p className="certificate__status">
                <FiCheck />
                Destinação ambientalmente adequada
            </p>
        </div>
        <figcaption>Imagem ilustrativa</figcaption>
    </figure>
);

const Documentation = () => (
    <section id="documentacao" className="section" aria-labelledby="documentacao-titulo">
        <div className="container split split--reverse">
            <div className="split__content">
                <SectionTitle
                    id="documentacao-titulo"
                    eyebrow="Destinação e conformidade"
                    title="Óleo com destino certo."
                    accent="E comprovado."
                    lead="Seu comércio cumpre a legislação ambiental sem acumular papel."
                />

                <ul className="list">
                    {compliance.map(({ title, text }) => (
                        <li key={title}>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </li>
                    ))}
                </ul>
            </div>

            <CertificateMockup />
        </div>
    </section>
);

export default Documentation;
