export default function HeaderItem(
    {name, isSelected, setSelected}: { name: string; isSelected: boolean; setSelected: (arg0: string) => void; }
) {
    return (
        <li>
            <button className={"tab" + (isSelected ? " selected" : "")}
                    aria-current={isSelected ? "page" : undefined}
                    onClick={() => setSelected(name)}>{name}</button>
        </li>
    )
}
