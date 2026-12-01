import {useState} from "react";
import Project from "./Project.tsx";
import Skills from "./Skills.tsx";
import HeaderItem from "./HeaderItem.tsx";
import Exp from "./Experience.tsx";
import {contacts, experience, projects, skills} from "./data.ts";

const TABS = ["Home", "Projects", "Skills", "Experience", "Contact"];

function App() {
    const [display, setDisplay] = useState<string>("Home");
    const select = (t: string) => {
        setDisplay(t);
        window.scrollTo(0, 0);
    };

    return (
        <>
            <header className="site-header">
                <nav className="container">
                    <ul className="tabs">
                        {TABS.map(t => <HeaderItem key={t} name={t} isSelected={display === t} setSelected={select}/>)}
                    </ul>
                </nav>
            </header>

            <main className="container" key={display}>
                {display === "Home" &&
                    <div className="hero page">
                        <h1 className="hero-name">Karl<br/>Arabit</h1>
                        <h3 className="hero-line one">Class of 2027</h3>
                        <h3 className="hero-line two">Aspiring Computer Science & Cybersecurity Major</h3>
                        <div className="hero-about">
                            <p>Co-founder and Executive Director of CyberAcad, a 501(c)(3) cybersecurity
                                education nonprofit. Co-founder and infrastructure lead for boroCTF.
                                3x CyberPatriot Platinum.</p>
                            <p>Strongest in Python. Learning C to go deep on reverse engineering and
                                binary exploitation.</p>
                        </div>
                    </div>}

                {display === "Projects" &&
                    <div className="page">
                        <h1 className="page-title">My Projects</h1>
                        <div className="card-grid">
                            {projects.map(p => <Project key={p.name} {...p}/>)}
                        </div>
                    </div>}

                {display === "Skills" &&
                    <div className="page">
                        <h1 className="page-title">Skills</h1>
                        <Skills array={skills}/>
                    </div>}

                {display === "Experience" &&
                    <div className="page">
                        <h1 className="page-title">My Experience</h1>
                        <div className="card-grid">
                            {experience.map(e => <Exp key={e.company} {...e}/>)}
                        </div>
                    </div>}

                {display === "Contact" &&
                    <div className="page">
                        <h1 className="page-title">Contact</h1>
                        <div className="card-grid">
                            {contacts.map(c => <Project key={c.name} {...c} showLink/>)}
                        </div>
                    </div>}
            </main>
        </>
    )
}

export default App
