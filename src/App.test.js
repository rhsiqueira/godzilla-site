import { render, screen } from '@testing-library/react';
import App from './App';

test('o título principal mantém a palavra-chave e o agendamento abre o WhatsApp com mensagem pronta', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /coleta de óleo de cozinha usado/i })).toBeInTheDocument();

    const [cta] = screen.getAllByRole('link', { name: /agendar coleta/i });
    expect(cta).toHaveAttribute('href', expect.stringContaining('wa.me/5511946447239?text='));
});

test('mostra as três formas de receber e mantém as âncoras antigas do site', () => {
    render(<App />);
    ['Crédito em loja', 'Pagamento na coleta', 'Produtos de limpeza'].forEach((name) =>
        expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
    );
    ['#como-funciona', '#espaco-do-gourmet', '#documentacao', '#portal', '#duvidas'].forEach((id) =>
        expect(document.querySelector(id)).not.toBeNull()
    );
});

test('o botão do Portal leva ao endereço do Portal do Cliente', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /acessar o portal/i })).toHaveAttribute(
        'href',
        'https://portal.godzillacoletadeoleo.com.br'
    );
});
