import React from 'react';

// Título de seção: rótulo curto, título em duas linhas (a segunda em destaque) e apoio opcional.
const SectionTitle = ({ eyebrow, title, accent, lead, id, align = 'start' }) => (
    <div className={`section-title section-title--${align}`}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id} className="section-title__heading">
            {title}
            {accent && (
                <>
                    {' '}
                    <span className="accent">{accent}</span>
                </>
            )}
        </h2>
        {lead && <p className="section-title__lead">{lead}</p>}
    </div>
);

export default SectionTitle;
