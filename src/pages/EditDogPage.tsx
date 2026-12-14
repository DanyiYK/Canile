import DogForm from "@/forms/DogForm"
import type { Dog } from "./HomePage"
import env from "@/utils/env"
import { Link, useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react"
import { ArrowLeft, Loader2 } from "lucide-react"

const EditDogPage = () => {
    const navigate = useNavigate()
    const { id } = useParams()

    const [defaultValues, setDefaultValue] = useState<Dog>()
    const [notFound, setNotFound] = useState(false)

    useEffect(() => {
        if (!id) return;

        fetch(`${env.VITE_API_URL}/dogs/${id}`).then(async res => {
            const data = await res.json()

            if (!res.ok) {
                setNotFound(true)
                return
            }

            setDefaultValue(data)
        })
    }, [])

    async function editDog(dog: Omit<Dog, "id">) {
        await fetch(`${env.VITE_API_URL}/dogs/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dog)
        })

        navigate("/")
    }

    return notFound ?
        <div className="w-screen h-screen flex flex-col justify-center items-center">
            <h1 className="text-3xl mb-2">404 - Il cane non è stato trovato</h1>
            <p className="text-xl opacity-75">Il cane è stata rimosso o non esiste.</p>
            <Link className="mt-4 text-blue-600 cursor-pointer" to="/">Ritorna alla home</Link>
        </div>
        :
        <div className="w-screen h-screen flex justify-center items-center gap-2 flex-col">
            <div className="flex gap-2 items-center justify-center">
                <Link to="/" className="p-2 rounded-full bg-gray-300"><ArrowLeft /></Link>
                <h1 className="text-3xl font-medium">Modifica dati cane</h1>
            </div>
            {defaultValues ? <DogForm onSubmit={editDog} default_values={defaultValues} /> : <Loader2 className="animate-spin" />}
        </div>
}

export default EditDogPage