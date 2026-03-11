import photoMoi from "../assets/photoMoi.png"
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center gap-10 p-10">

      <div className="max-w-xl">
        <h1 className="text-5xl font-bold mb-4">
          Bienvenue dans mon portfolio
        </h1>

        <p className="text-xl text-gray-200">
          Je suis Mame Gass Diouf, étudiant en Licence 2 Génie Informatique
        </p>

        <p className="mt-4 text-gray-200">
          Passionné par le développement web, les réseaux informatiques et les technologies modernes.
        </p>

        <Link to="/projects">
          <button className="bg-yellow-500 px-6 py-3 rounded-lg hover:bg-yellow-600 mt-6">
            Voir mes projets
          </button>
        </Link>
      </div>

      <div>
        <img
          src={photoMoi}
          alt="Mame Gass Diouf"
          className="rounded-full w-52 h-52 object-cover shadow-lg border-4 border-white"
        />
      </div>

    </div>
  );
};

export default Home;
