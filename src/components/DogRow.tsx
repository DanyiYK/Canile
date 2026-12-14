import type { Dog } from "@/pages/HomePage"
import { cn } from "@/utils/cn"
import { ChevronDown, Dog as DogIcon, Edit, Loader2, Star, Trash } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"


type DogRowParams = {
  dog: Dog,
  favorite: boolean,
  onDelete?: (dog: Dog) => Promise<void>,
  onFavorite?: (dog: Dog, favorite: boolean) => Promise<void>
}

const DogRow = ({ dog, favorite, onDelete, onFavorite }: DogRowParams) => {
  const [loadingFavorite, setLoadingFavorite] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [moreDetails, setMoreDetails] = useState(false)

  return (
    <div className="select-none max-w-2xl w-full flex flex-col gap-1">
      <div className="flex items-center justify-between rounded-full overflow-hidden bg-gray-200 pl-6 border-gray-300 border duration-100 hover:bg-gray-100 hover:cursor-pointer" onClick={() => {
        setMoreDetails(prev => !prev)
      }}>
        <div className="flex items-center justify-center gap-4">
          <ChevronDown className={cn("duration-200", moreDetails && "rotate-180")} />

          <div className="p-4 rounded-full bg-black/10">
            <DogIcon />
          </div>
          <div>
            <p className="font-medium">{dog.name}</p>
            <p className="opacity-75 text-sm">{dog.ageYears} ann{dog.ageYears == 1 ? "o" : "i"}</p>
          </div>
          {/**/}
        </div>

        <div className="flex items-center justify-center">
          {/* Favorite button */}
          <button disabled={loadingFavorite} onClick={async e => {
            e.stopPropagation()
            setLoadingFavorite(true)
            await onFavorite?.(dog, !dog.favorite)
            setLoadingFavorite(false)
          }} className="p-6 bg-transparentborder-l border-gray-300 duration-100 hover:bg-gray-400">
            {loadingFavorite ? <Loader2 className="animate-spin" /> : <Star className={cn("text-gray-500", favorite ? "fill-yellow-300" : "fill-gray-200")} />}
          </button>

          {/* Edit button */}
          <Link to={`/dogs/${dog.id}`} className="p-6 bg-transparent border-x border-gray-300 duration-100 hover:bg-gray-400"><Edit /></Link>

          {/* Delete button */}
          <button disabled={deleting} className="p-6 bg-transparent border-gray-300 duration-100 hover:bg-gray-400" onClick={async e => {
            e.stopPropagation()
            setDeleting(true)
            await onDelete?.(dog)
            setDeleting(false)
          }} >
            {deleting ? <Loader2 className="animate-spin" /> : <Trash />}
          </button>
        </div>
      </div>
      {moreDetails && <div className="px-2 bg-gray-100 border-gray-300 border overflow-hidden flex gap-2 items-center justify-around rounded-full h-fit py-2">
        <div>
          <p className="font-medium">Taglia</p>
          <p className="opacity-75 text-sm">{dog.size}</p>
        </div>
        <div>
          <p className="font-medium">Vaccinato</p>
          <p className="opacity-75 text-sm">{dog.vaccinated ? "Sì" : "No"}</p>
        </div>
        <div>
          <p className="font-medium">Razza</p>
          <p className="opacity-75 text-sm">{dog.breed}</p>
        </div>
        {
          dog.shelter && <div>
            <p className="font-medium">Rifugio</p>
            <p className="opacity-75 text-sm">"{dog.shelter.name}", {dog.shelter.city}</p>
          </div>
        }
      </div>}
    </div >
  )
}

export default DogRow