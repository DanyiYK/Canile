import { Edit, Star, Trash } from "lucide-react"
import type { Dog } from "../pages/Home"


type DogRowParams = {
  dog: Dog,
  favorite: boolean,
  onDelete?: () => void,
  onEdit?: () => void,
  onFavorite?: () => void
}

const DogRow = ({ dog, favorite, onDelete, onEdit, onFavorite }: DogRowParams) => {
  return (
    <div className="flex items-center justify-between max-w-xl w-full">
      <div>
        <p>{dog.name}</p>
        <p className="opacity-75">{dog.breed}</p>
      </div>

      <div className="flex items-center justify-center">
        <button className="p-4 bg-gray-200">
          <Star />
        </button>
        <button className="p-4 bg-gray-200">
          <Edit />
        </button>
        <button className="p-4 bg-gray-200">
          <Trash />
        </button>
      </div>
    </div>
  )
}

export default DogRow