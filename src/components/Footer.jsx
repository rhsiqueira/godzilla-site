import React from 'react';
import { company, contact, legal, messages, navigation, portalUrl, whatsappLink } from '../data/site';
import '../styles/footer.css';

const Footer = () => (
    <footer className="site-footer">
        <div className="container site-footer__grid">
            <div className="site-footer__brand">
                <img src="/LogoNome-branco.svg" alt={company.name} width="100" height="56" />
                <p>Coleta e destinação de óleo de cozinha usado para o food service. {company.coverage}.</p>
            </div>

            <nav aria-label="Seções da página">
                <h2 className="site-footer__title">Navegação</h2>
                <ul className="site-footer__list">
                    {navigation.map(({ href, label }) => (
                        <li key={href}>
                            <a href={href}>{label}</a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div>
                <h2 className="site-footer__title">Contato</h2>
                <ul className="site-footer__list">
                    <li>
                        <a href={whatsappLink(messages.schedule)} target="_blank" rel="noopener noreferrer">
                            WhatsApp {contact.whatsappLabel}
                        </a>
                    </li>
                    <li>
                        <a href={contact.phoneUrl}>Telefone {contact.phoneLabel}</a>
                    </li>
                    <li>
                        <a href={contact.emailUrl}>{contact.email}</a>
                    </li>
                    <li>
                        <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                            Instagram {contact.instagramLabel}
                        </a>
                    </li>
                </ul>
            </div>

            <div>
                <h2 className="site-footer__title">Clientes</h2>
                <ul className="site-footer__list">
                    <li>
                        <a href={portalUrl} target="_blank" rel="noopener">
                            Portal do Cliente
                        </a>
                    </li>
                    <li>
                        <a href={whatsappLink(messages.portal)} target="_blank" rel="noopener noreferrer">
                            Solicitar acesso
                        </a>
                    </li>
                </ul>
            </div>
        </div>

        <div className="container site-footer__bottom">
            <p>
                © {new Date().getFullYear()} {company.name} · CNPJ {legal.cnpj} · São Paulo – SP
            </p>
            <p>
                Desenvolvimento:{' '}
                <a href="https://github.com/rhsiqueira" target="_blank" rel="noopener noreferrer">
                    rhsiqueira
                </a>
            </p>
        </div>
    </footer>
);

export default Footer;
