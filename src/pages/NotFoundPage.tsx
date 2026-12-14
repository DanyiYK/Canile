import { Link } from "react-router"

const NotFoundPage = () => {
    return <div className="w-screen h-screen flex flex-col justify-center items-center">
        <h1 className="text-3xl mb-2">404 - Page non trovata</h1>
        <p className="text-xl opacity-75">La pagina è stata rimossa o non esiste.</p>
        <Link className="mt-4 text-blue-600 cursor-pointer" to="/">Ritorna alla home</Link>
    </div>
}

export default NotFoundPage