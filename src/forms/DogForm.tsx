import Input from "@/components/Input"
import PillowSelect from "@/components/PillowSelect"
import type { Dog, Shelter } from "@/pages/HomePage"
import env from "@/utils/env"
import { Loader2 } from "lucide-react"
import { useEffect, useState } from "react"

const AVAILABLE_SIZES = ["piccola", "media", "grande"]

const DEFAULT_FORMDATA = {
    name: "",
    breed: "",
    ageYears: 0,
    size: "piccola" as "piccola" | "media" | "grande",
    vaccinated: false,
    shelterId: "-1" as Shelter["id"]
}
type FormData = typeof DEFAULT_FORMDATA
type DogFormParameters = {
    default_values?: typeof DEFAULT_FORMDATA,
    onSubmit: (dog: Omit<Dog, "id">) => Promise<void>
}
const DogForm = ({ default_values, onSubmit }: DogFormParameters) => {
    const [sentOnce, setSentOnce] = useState(false)
    const [sending, setSending] = useState(false)
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState<typeof DEFAULT_FORMDATA>(DEFAULT_FORMDATA)
    const [shelters, setShelters] = useState<Shelter[]>([])

    useEffect(() => {
        setFormData(default_values ? default_values : DEFAULT_FORMDATA)
    }, [default_values])

    useEffect(() => {
        fetch(`${env.VITE_API_URL}/shelters`).then(async res => {
            const data: Shelter[] = await res.json()

            setShelters(data)

            if (data.length !== 0) {
                formData.shelterId = data[0].id
            }

            setLoading(false)
        })
    }, [])

    const selectedShelter = shelters?.find(value => value.id === formData.shelterId)
    const formErrors = getFormErrors(formData)

    return loading ? <Loader2 className="animate-spin" /> :
        <form className="border border-gray-300 bg-gray-200 rounded-lg max-w-md w-full px-4 py-2 flex flex-col gap-4" onSubmit={async e => {
            e.preventDefault()

            if (!sentOnce) setSentOnce(true);

            if (Object.values(formErrors).find(value => value.length !== 0) !== undefined) {
                return
            }

            setSending(true)
            await onSubmit(formData)
            setSending(false)
        }}>
            <Input errors={sentOnce ? formErrors.name : undefined} fieldName="Nome" value={formData.name} placeholder="Nome" onChange={e => setFormData(prev => { return { ...prev, name: e.target.value } })}></Input>
            <Input errors={sentOnce ? formErrors.breed : undefined} fieldName="Razza" value={formData.breed} placeholder="Razza" onChange={e => setFormData(prev => { return { ...prev, breed: e.target.value } })}></Input>
            <Input errors={sentOnce ? formErrors.ageYears : undefined} fieldName="Età" value={formData.ageYears} type="number" placeholder="Età" onChange={e => setFormData(prev => { return { ...prev, ageYears: +e.target.value } })}></Input>

            <div>
                <PillowSelect name="Taglia" value={{ display: formData.size, id: formData.size }} options={AVAILABLE_SIZES.map(value => { return { display: value, id: value } })} onChange={newValue => setFormData(prev => {
                    return {
                        ...prev,
                        size: newValue.id as "piccola" | "media" | "grande"
                    }
                })} />
            </div>

            <div>
                <PillowSelect name="Rifugio" mode="list" value={{ display: selectedShelter ? `${selectedShelter.name}, ${selectedShelter.city}` : "", id: formData.shelterId || "" }} options={shelters.map(value => { return { display: `"${value.name}", ${value.city}`, id: value.id } })} onChange={newValue => setFormData(prev => {
                    return {
                        ...prev,
                        shelterId: newValue.id
                    }
                })} />
            </div>

            <div className="flex gap-2 select-none">
                <Input name="vaccinated" id="vaccinated" type="checkbox" onChange={e => setFormData(prev => {
                    return {
                        ...prev,
                        vaccinated: e.target.checked
                    }
                })} />
                <label htmlFor="vaccinated">Vaccinato</label>
            </div>

            <button disabled={sending} className="max-w-xl w-full px-6 py-3 rounded-full bg-gray-400 duration-100 hover:bg-gray-300 hover:cursor-pointer disabled:opacity-45">{loading && <Loader2 className="animate-spin" />}{default_values ? "Modifica" : "Crea"}</button>
        </form>
}

function getFormErrors(values: FormData): { [field in keyof FormData]: string[] } {
    const errors: { [field in keyof FormData]: string[] } = {
        ageYears: [],
        breed: [],
        name: [],
        shelterId: [],
        size: [],
        vaccinated: []
    }

    if (values.ageYears <= 0) errors.ageYears.push("L'età non può essere 0 o negativa!");

    if (values.name.length <= 2) errors.name.push("Il nome dev'essere lungo almeno 3 caratteri!");
    if (values.name.length >= 50) errors.name.push("Il nome non può superare i 50 caratteri!");
    if (/[!""£$%&/()=?^1234567890]/.test(values.name)) errors.name.push("Il nome non può contenere numeri speciali o numeri!");

    if (values.breed.length <= 2) errors.breed.push("La razza dev'essere lunga almeno 3 caratteri!");
    if (values.breed.length >= 50) errors.breed.push("La razza non può superare i 50 caratteri!");
    if (/[!""£$%&/()=?^1234567890]/.test(values.breed)) errors.breed.push("La razza non può contenere numeri speciali o numeri!");


    return errors
}

export default DogForm