import { Link } from "react-router-dom"

export default function Navbar() {

  return (

    <nav className="flex justify-between items-center p-6 bg-red-700 text-white">


      <h1 className="text-2xl font-bold text-white bg-gradient-to-r from-yellow-400 to-red-500  px-3 py-1 rounded-lg shadow-lg">
       MGD
      </h1>

      <ul className="flex gap-6">

        <li>
          <Link
            to="/"
            className="hover:text-yellow-400 transition duration-300"
          >
            Accueil
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            className="hover:text-yellow-400 transition duration-300"
          >
            À propos
          </Link>
        </li>

        <li>
          <Link
            to="/projects"
            className="hover:text-yellow-400 transition duration-300"
          >
            Projects
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            className="hover:text-yellow-400 transition duration-300"
          >
            Contact
          </Link>
        </li>
        
      </ul>

    </nav>

  )
}