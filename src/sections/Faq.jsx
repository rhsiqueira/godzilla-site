import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';
import { faq, whatsappLink } from '../data/site';

const Faq = () => (
    <section id="duvidas" className="section section--tint" aria-labelledby="duvidas-titulo">
        <div className="container faq">
            <div className="faq__intro">
                <SectionTitle id="duvidas-titulo" eyebrow="Dúvidas" title="Perguntas" accent="frequentes." />
                <a className="link-arrow" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    Fale com a gente
                    <FiArrowRight aria-hidden="true" />
                </a>
            </div>

            <div className="faq__list">
                {faq.map(({ question, answer }) => (
                    <details key={question} className="faq__item">
                        <summary>{question}</summary>
                        <p>{answer}</p>
                    </details>
                ))}
            </div>
        </div>
    </section>
);

export default Faq;
