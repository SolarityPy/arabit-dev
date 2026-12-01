import type {ProjectItem} from "./data.ts";
import Card from "./Card.tsx";

export default function Project({name, description, picture, mark, link, showLink}: ProjectItem & { showLink?: boolean }) {
    return (
        <Card link={link} img={picture} mark={mark} alt={name + " logo"}>
            <h2>{name}</h2>
            <p className={showLink ? "card-link" : "card-desc"}>{description}</p>
        </Card>
    )
}
