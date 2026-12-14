import DogRow from "@/components/DogRow"
import env from "@/utils/env"
import { Loader2, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import { Link } from "react-router"

export type Shelter = {
    id: string,
    name: string,
    city: string
}

export type Dog = {
    id: string,
    name: string,
    breed: string,
    ageYears: number,
    size: "piccola" | "media" | "grande",
    vaccinated: boolean,
    shelterId: string,
    favorite?: boolean,
    shelter?: Shelter
}

const HomePage = () => {
    const [dogs, setDogs] = useState<Dog[]>()

    useEffect(() => {
        fetch(`${env.VITE_API_URL}/dogs?_embed=shelter`).then(res => res.json().then(data => {
            setDogs(data)
        }))
    }, [])

    async function deleteDog(dog: Dog) {
        const res = await fetch(`${env.VITE_API_URL}/dogs/${dog.id}`, {
            method: "DELETE"
        })

        if (!res.ok) return;

        setDogs(prev => prev?.filter(value => value.id != dog.id))
    }

    async function setFavoriteDog(dog: Dog, favorited: boolean) {
        const res = await fetch(`${env.VITE_API_URL}/dogs/${dog.id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "favorite": favorited
            })
        })

        if (!res.ok) return;

        const data = await res.json()

        setDogs(prev => prev?.map(value => value.id == dog.id ? data : value))
    }

    return (
        <div className="flex flex-col items-center gap-2 max-w-xl mx-auto pt-8">
            <h1 className="w-full text-3xl">Lista cani</h1>

            <div className="w-full">
                <Link to="/dogs/new" className="w-fit px-6 py-3 flex bg-gray-300 rounded-full"><Plus /> Aggiungi un cane</Link>
            </div>

            {dogs ?
                dogs.map(dog => <DogRow key={dog.id} dog={dog} favorite={!!dog.favorite} onFavorite={setFavoriteDog} onDelete={deleteDog} />)
                :
                <Loader2 className="animate-spin" />}
        </div>
    )
}

export default HomePage