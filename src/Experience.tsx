import type {ExperienceItem} from "./data.ts";
import Card from "./Card.tsx";

export default function Exp({company, position, start, end, description, imgSrc, mark, link}: ExperienceItem) {
    return (
        <Card link={link} img={imgSrc} mark={mark} alt={company + " logo"}>
            <h2>{company}</h2>
            <p className="card-role">{position}{start && ` (${start}-${end ?? "Present"})`}</p>
            <p className="card-desc">{description}</p>
        </Card>
    )
}
