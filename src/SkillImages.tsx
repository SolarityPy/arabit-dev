import Java from "./assets/Java.png"
import Python from "./assets/Python.png"
import HTML from "./assets/HTML.png"
import JS from "./assets/JavaScript.png"
import React from "./assets/React.png"

const imageMap : {
    [key: string] : string
} = {
    "Java": Java,
    "Python": Python,
    "HTML & CSS": HTML,
    "JavaScript": JS,
    "React": React,
}



export default function skillImage({skill} : {skill : string}) {
    if (skill in imageMap) {
        const image = imageMap[skill]
        return (
            <>
                <img src={image} alt={skill} style={{width: '20%'}}></img>
            </>
        )
    }

}