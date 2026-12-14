import { cn } from "@/utils/cn"

type Option = { display: string, id: string }
type PillowSelectParams = {
    name: string,
    value?: Option,
    options: Option[],
    onChange: (newValue: Option) => void,
    mode?: "list" | "pillow"
}
const PillowSelect = ({ name, value, options, mode = "pillow", onChange }: PillowSelectParams) => {
    return <div>
        <p>{name}</p>
        <div className={cn("flex items-center justify-evenly bg-gray-100 overflow-hidden", mode === "list" && "flex-col rounded-lg h-fit", mode === "pillow" && "rounded-xl h-8")}>
            {options.map(option => <button key={option.id} type="button" className={cn("w-full duration-300 hover:cursor-pointer hover:bg-gray-200", option.id == value?.id && "bg-gray-300", mode == "list" ? "w-full px-2 py-1" : "h-full")} onClick={() => onChange?.(option)}>{option.display}</button>)}
        </div>
    </div >
}

export default PillowSelect