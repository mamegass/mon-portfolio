
export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-10 ">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        <p className="text-sm md:mb-0">
          © 2026 Mon Portfolio. Tous droits réservés.
        </p>

        
        <div className="flex gap-4">
          <a
            href="https://github.com/mamegass/site-immobilier-3"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mamegass/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:mamegassdiouf@gmail.com"
            className="hover:text-blue-400 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}