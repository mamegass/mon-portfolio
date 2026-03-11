export default function ProjectCard({ title, description, image }) {
  return (
    <div className="shadow-lg rounded p-4 hover:scale-105 transition duration-300">
      <img src={image} alt={title} className="rounded mb-4" />
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p>{description}</p>
    </div>
  );
}