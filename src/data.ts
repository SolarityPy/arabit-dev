import cyberacad from "./assets/cyberacad.png";
import boroctf from "./assets/boroctf.png";
import tsa from "./assets/tsa.png";
import mun from "./assets/mun.png";
import njccic from "./assets/njccic.png";
export type ProjectItem = {
    name: string;
    description: string;
    picture?: string;
    mark?: string; // shown in the logo slot when there is no logo
    link?: string;
};

export type ExperienceItem = {
    company: string;
    position: string;
    start?: string;
    end?: string;
    description: string;
    link?: string;
    imgSrc?: string;
    mark?: string;
};

export const projects: ProjectItem[] = [
    {
        name: "CyberAcad",
        description: "Free bite-sized cybersecurity lessons and hands-on labs for middle and high schoolers. 700+ users.",
        picture: cyberacad,
        link: "https://cyberacad.org",
    },
    {
        name: "boroCTF",
        description: "International Capture-the-Flag competition I co-founded and run infrastructure for. 2,000+ competitors from 93+ countries in 2026.",
        picture: boroctf,
        link: "https://boroctf.com",
    },
    {
        name: "kickCTF",
        mark: "kC",
        description: "Flash CTF platform for NJCCIC Cyber Day: short events with a few hundred players registering at once. Built on CTFd with a custom theme.",
    },
    {
        name: "Lime",
        mark: "Li",
        description: "CyberPatriot scripting engine, part of citrus-suite. Python and Cython.",
    },
    {
        name: "Lemon",
        mark: "Le",
        description: "Aeacus configuration maker and helper, part of citrus-suite. Python.",
    },
];

export const experience: ExperienceItem[] = [
    {
        company: "CyberAcad",
        position: "Co-founder & Executive Director",
        start: "March 2026",
        end: "Present",
        link: "https://cyberacad.org",
        imgSrc: cyberacad,
        description: "A 501(c)(3) nonprofit expanding cybersecurity education to middle and high schoolers, with 700+ users.",
    },
    {
        company: "boroCTF",
        position: "Co-founder & Infrastructure Lead",
        start: "December 2025",
        end: "Present",
        link: "https://boroctf.com",
        imgSrc: boroctf,
        description: "A Capture-the-Flag competition with 2,000+ competitors from 93+ countries. Now CyberAcad's official CTF.",
    },
    {
        company: "TSA",
        position: "Chapter President",
        start: "June 2024",
        end: "Present",
        imgSrc: tsa,
        description: "Lead a 60+ member club and a 5 member officer board at Freehold High School, directing club preparation for the NJ State Conference.",
    },
    {
        company: "Model UN",
        position: "Officer & European Summit Chair",
        start: "January 2025",
        end: "Present",
        link: "https://gpyce.org",
        imgSrc: mun,
        description: "Officer for the 2027 YMCA Model UN Conference, chairing the European Summit (40+ delegates). Directed parliamentary procedure and facilitated debate.",
    },
    {
        company: "NJCCIC",
        position: "Advanced Cybersecurity Intern",
        start: "June 2026",
        end: "October 2026",
        link: "https://www.cyber.nj.gov",
        imgSrc: njccic,
        description: "Researched IoT and smart device vulnerabilities. Hosted a Cyber Day CTF for the NJCCIC, creating over 20 original challenges. Still organise kickCTF for NJCCIC Cyber Day.",
    },
    {
        company: "CyberPatriot",
        mark: "CP",
        position: "Competitor",
        description: "3x Platinum. Build citrus-suite tooling (Lime and Lemon) for the competition.",
    },
];

// Python first: it's the strongest.
export const skills: string[] = [
    "Python", "Java", "C (learning, for RE/pwn)", "JavaScript", "React", "HTML & CSS",
    "Windows blue teaming", "Web exploitation", "OSINT", "Forensics", "Cryptography",
    "Docker", "Linux servers", "Nginx", "Cloudflare", "CTFd",
];

export const contacts: ProjectItem[] = [
    { name: "GitHub", description: "github.com/SolarityPy", link: "https://github.com/SolarityPy" },
    { name: "CyberAcad", description: "cyberacad.org", link: "https://cyberacad.org" },
    { name: "boroCTF", description: "boroctf.com", link: "https://boroctf.com" },
];
