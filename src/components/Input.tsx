import { cn } from "@/utils/cn"
import type { HTMLProps } from "react"

type InputParams = HTMLProps<HTMLInputElement> & {
    fieldName?: string,
    errors?: string[]
}
const Input = ({ fieldName, errors, className, ...props }: InputParams) => {
    return <div>
        {fieldName && <p>{fieldName}</p>}
        <input {...props} className={cn("w-full max-w-md px-2 py-1 bg-gray-200 rounded-sm border border-gray-400", className)}></input>
        {errors?.map(value => <p className="text-red-400">{value}</p>)}
    </div>
}

export default Input