// All the site's content. Edit here; the components only lay it out.

export type Project = {
    name: string;
    description: string;
    link?: string;
};

export type Role = {
    org: string;
    role: string;
    dates?: string;
    description: string;
    link?: string;
};

export type SkillGroup = {
    name: string;
    items: string[];
};

export type Contact = {
    name: string;
    label: string;
    link: string;
};

export const projects: Project[] = [
    {
        name: "CyberAcad",
        description: "Free bite-sized cybersecurity lessons and hands-on labs for middle and high schoolers. 700+ users.",
        link: "https://cyberacad.org",
    },
    {
        name: "boroCTF",
        description: "International Capture-the-Flag competition I co-founded and run infrastructure for. 2,000+ competitors from 93+ countries in 2026.",
        link: "https://boroctf.com",
    },
    {
        name: "kickCTF",
        description: "Flash CTF platform for NJCCIC Cyber Day: short events with a few hundred players registering at once. Built on CTFd with a custom theme.",
    },
    {
        name: "Lime",
        description: "CyberPatriot scripting engine, part of citrus-suite. Python and Cython.",
    },
    {
        name: "Lemon",
        description: "Aeacus configuration maker and helper, part of citrus-suite. Python.",
    },
];

export const experience: Role[] = [
    {
        org: "CyberAcad",
        role: "Co-founder & Executive Director",
        dates: "Mar 2026 – Present",
        link: "https://cyberacad.org",
        description: "A 501(c)(3) nonprofit expanding cybersecurity education to middle and high schoolers, with 700+ users.",
    },
    {
        org: "boroCTF",
        role: "Co-founder & Infrastructure Lead",
        dates: "Dec 2025 – Present",
        link: "https://boroctf.com",
        description: "A Capture-the-Flag competition with 2,000+ competitors from 93+ countries. Now CyberAcad's official CTF.",
    },
    {
        org: "NJCCIC",
        role: "Advanced Cybersecurity Intern",
        dates: "Jun 2026 – Oct 2026",
        link: "https://www.cyber.nj.gov",
        description: "Researched IoT and smart device vulnerabilities. Hosted a Cyber Day CTF for the NJCCIC, creating over 20 original challenges. Still organise kickCTF for NJCCIC Cyber Day.",
    },
    {
        org: "TSA",
        role: "Chapter President",
        dates: "Jun 2024 – Present",
        description: "Lead a 60+ member club and a 5 member officer board at Freehold High School, directing club preparation for the NJ State Conference.",
    },
    {
        org: "Model UN",
        role: "Officer & European Summit Chair",
        dates: "Jan 2025 – Present",
        link: "https://gpyce.org",
        description: "Officer for the 2027 YMCA Model UN Conference, chairing the European Summit (40+ delegates). Directed parliamentary procedure and facilitated debate.",
    },
    {
        org: "CyberPatriot",
        role: "Competitor",
        description: "3x Platinum. Build citrus-suite tooling (Lime and Lemon) for the competition.",
    },
];

// Python first: it's the strongest.
export const skills: SkillGroup[] = [
    {name: "Languages", items: ["Python", "Java", "C (learning, for RE/pwn)", "JavaScript", "React", "HTML & CSS"]},
    {name: "Security", items: ["Windows blue teaming", "Web exploitation", "OSINT", "Forensics", "Cryptography"]},
    {name: "Infrastructure", items: ["Docker", "Linux servers", "Nginx", "Cloudflare", "CTFd"]},
];

export const contacts: Contact[] = [
    {name: "GitHub", label: "github.com/SolarityPy", link: "https://github.com/SolarityPy"},
    {name: "CyberAcad", label: "cyberacad.org", link: "https://cyberacad.org"},
    {name: "boroCTF", label: "boroctf.com", link: "https://boroctf.com"},
];
