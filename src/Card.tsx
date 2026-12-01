import type {ReactNode} from "react";

// Bordered card. With a link it gets the purple edges on hover.
// Every card gets the same 64px slot: the logo, or a short text mark when there is no logo.
export default function Card({link, img, mark, alt, children}: {
    link?: string;
    img?: string;
    mark?: string;
    alt: string;
    children: ReactNode;
}) {
    const inner = (
        <>
            {img ? <img className="card-logo" src={img} alt={alt} loading="lazy"/>
                : mark ? <div className="card-mark" aria-hidden="true">{mark}</div> : null}
            <div className="card-body">{children}</div>
        </>
    );
    return link
        ? <a className="card" href={link} target="_blank" rel="noreferrer noopener">{inner}</a>
        : <div className="card">{inner}</div>;
}
