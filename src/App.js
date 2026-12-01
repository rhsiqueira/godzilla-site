import React from 'react';

import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFab from './components/WhatsAppFab';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Payment from './sections/Payment';
import HowItWorks from './sections/HowItWorks';
import Portal from './sections/Portal';
import Documentation from './sections/Documentation';
import Faq from './sections/Faq';
import FinalCta from './sections/FinalCta';

const App = () => (
    <>
        <a className="skip-link" href="#conteudo">
            Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">
            <Hero />
            <Stats />
            <Payment />
            <HowItWorks />
            <Portal />
            <Documentation />
            <Faq />
            <FinalCta />
        </main>
        <Footer />
        <WhatsAppFab />
    </>
);

export default App;
