import DogRow from "@/components/DogRow"
import env from "@/utils/env"
import { useEffect, useState } from "react"

export type Dog = {
    id: string,
    name: string,
    breed: string,
    ageYears: number,
    size: "piccola" | "media" | "grande",
    vaccinated: boolean,
    shelterId: string
}


const Home = () => {
    const [dogs, setDogs] = useState<Dog[]>([])

    useEffect(() => {
        fetch(`${env.VITE_API_URL}/dogs`).then(res => res.json().then(data => {
            setDogs(data)
        }))
    }, [])

    return (
        <div className="flex flex-col">
            {dogs.map(dog => <DogRow key={dog.id} dog={dog} favorite={false} />)}
        </div>
    )
}

export default Home