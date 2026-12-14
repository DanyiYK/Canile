import DogForm from "@/forms/DogForm"
import type { Dog } from "./HomePage"
import env from "@/utils/env"
import { Link, useNavigate } from "react-router"
import { ArrowLeft } from "lucide-react"

const AddDogPage = () => {
    const navigate = useNavigate()

    async function addDog(dog: Omit<Dog, "id">) {
        await fetch(`${env.VITE_API_URL}/dogs`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dog)
        })

        navigate("/")
    }

    return <div className="w-screen h-screen flex justify-center items-center gap-2 flex-col">
        <div className="flex gap-2 items-center justify-center">
            <Link to="/" className="p-2 rounded-full bg-gray-300"><ArrowLeft /></Link>
            <h1 className="text-3xl font-medium">Aggiungi un cane</h1>
        </div>
        <DogForm onSubmit={addDog} />
    </div>
}

export default AddDogPage