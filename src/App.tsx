import {useEffect, useState, type JSX, type ReactNode} from "react";
import {contacts, experience, projects, skills} from "./data.ts";

// Tabs are real links (#projects etc.), so each one can be shared and the back button works.
const TABS = ["Home", "Projects", "Experience", "Skills", "Contact"] as const;
type Tab = typeof TABS[number];

const hashFor = (t: Tab) => t === "Home" ? "#" : "#" + t.toLowerCase();

function tabFromHash(): Tab {
    const h = window.location.hash.slice(1).toLowerCase();
    return TABS.find(t => t.toLowerCase() === h) ?? "Home";
}

const External = ({href, className, children}: { href: string; className?: string; children: ReactNode }) =>
    <a href={href} className={className} target="_blank" rel="noreferrer noopener">{children}</a>;

function Home() {
    return (
        <section className="home">
            <h1 className="name">Karl<br/>Arabit</h1>
            <p className="tagline">Class of 2027<br/>Aspiring Computer Science & Cybersecurity Major</p>
            <div className="about">
                <p>Co-founder and Executive Director of CyberAcad, a 501(c)(3) cybersecurity
                    education nonprofit. Co-founder and infrastructure lead for boroCTF.
                    3x CyberPatriot Platinum.</p>
                <p>Strongest in Python. Learning C to go deep on reverse engineering and
                    binary exploitation.</p>
            </div>
            <ul className="inline-links">
                {contacts.map(c => <li key={c.name}><External href={c.link}>{c.name}</External></li>)}
            </ul>
        </section>
    );
}

function Projects() {
    return (
        <section>
            <h1 className="title">Projects</h1>
            <ul className="rows">
                {projects.map(p =>
                    <li key={p.name} className="row">
                        <h2 className="row-head">
                            {p.link ? <External href={p.link}>{p.name}</External> : p.name}
                        </h2>
                        {p.link && <p className="row-meta">{p.link.replace(/^https?:\/\/(www\.)?/, "")}</p>}
                        <p className="row-text">{p.description}</p>
                    </li>)}
            </ul>
        </section>
    );
}

function Experience() {
    return (
        <section>
            <h1 className="title">Experience</h1>
            <ul className="rows">
                {experience.map(e =>
                    <li key={e.org} className="row split">
                        <p className="side">{e.dates}</p>
                        <div>
                            <h2 className="row-head">
                                {e.link ? <External href={e.link}>{e.org}</External> : e.org}
                            </h2>
                            <p className="row-meta">{e.role}{e.dates && <span className="dates-inline">{e.dates}</span>}</p>
                            <p className="row-text">{e.description}</p>
                        </div>
                    </li>)}
            </ul>
        </section>
    );
}

function Skills() {
    return (
        <section>
            <h1 className="title">Skills</h1>
            <ul className="rows">
                {skills.map(g =>
                    <li key={g.name} className="row split">
                        <h2 className="side">{g.name}</h2>
                        <ul className="skill-list">
                            {g.items.map(s => <li key={s}>{s}</li>)}
                        </ul>
                    </li>)}
            </ul>
        </section>
    );
}

function Contact() {
    return (
        <section>
            <h1 className="title">Contact</h1>
            <ul className="rows">
                {contacts.map(c =>
                    <li key={c.name} className="row split">
                        <h2 className="side">{c.name}</h2>
                        <External href={c.link} className="contact-link">{c.label}</External>
                    </li>)}
            </ul>
        </section>
    );
}

const PAGES: Record<Tab, () => JSX.Element> = {
    Home, Projects, Experience, Skills, Contact,
};

export default function App() {
    const [tab, setTab] = useState<Tab>(tabFromHash);

    useEffect(() => {
        const onHash = () => {
            setTab(tabFromHash());
            window.scrollTo(0, 0);
        };
        window.addEventListener("hashchange", onHash);
        return () => window.removeEventListener("hashchange", onHash);
    }, []);

    useEffect(() => {
        document.title = tab === "Home" ? "Karl Arabit" : `${tab} | Karl Arabit`;
    }, [tab]);

    const Page = PAGES[tab];
    return (
        <>
            <header className="site-header">
                <nav className="wrap">
                    <ul className="tabs">
                        {TABS.map(t =>
                            <li key={t}>
                                <a href={hashFor(t)} className="tab" aria-current={t === tab ? "page" : undefined}
                                   onClick={e => {
                                       // "#" alone doesn't fire hashchange in every browser; clear it cleanly instead.
                                       if (t === "Home") {
                                           e.preventDefault();
                                           history.pushState(null, "", window.location.pathname);
                                           setTab("Home");
                                           window.scrollTo(0, 0);
                                       }
                                   }}>{t}</a>
                            </li>)}
                    </ul>
                </nav>
            </header>
            <main className="wrap page" key={tab}>
                <Page/>
            </main>
        </>
    );
}
