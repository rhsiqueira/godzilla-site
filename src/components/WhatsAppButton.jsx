import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { messages, whatsappLink } from '../data/site';

// Botão que abre o WhatsApp com uma mensagem pronta (chave de `messages`).
const WhatsAppButton = ({ message = 'schedule', variant = 'primary', className = '', children }) => (
    <a
        className={`btn btn--${variant} ${className}`}
        href={whatsappLink(messages[message])}
        target="_blank"
        rel="noopener noreferrer"
    >
        {children}
        <FiArrowRight aria-hidden="true" />
    </a>
);

export default WhatsAppButton;
