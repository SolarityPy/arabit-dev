import {useState} from "react";
import skillImage from "./SkillImages.tsx";

export default function Skills({array}: { array: string[] }) {
    const [hovering, setHovering] = useState<string | null>(null);

    return (
        <>
            <ul className="skill-list">
                {array.map((skill) =>
                    <li key={skill} className="skill"
                        onMouseOver={() => setHovering(skill)} onMouseOut={() => setHovering(null)}>
                        {skill}
                    </li>
                )}
            </ul>
            <div className="skill-image">
                {hovering && skillImage({skill: hovering})}
            </div>
        </>
    )
}
