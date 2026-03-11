import { useState } from "react"

export default function Contact() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

 const handleSubmit = (e) => {
    e.preventDefault()
    alert("Message envoyé !")
  }

  return (

    <div className="p-10 max-w-xl mx-auto animate-fade-in">

      <h2 className="text-3xl font-bold mb-6">
        Contact
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >

        <fieldset>
          <input
            type="text"
            placeholder="Nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded focus:ring-2 focus:ring-blue-600 transition"
          />
        </fieldset>

        <fieldset>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 rounded focus:ring-2 focus:ring-blue-600 transition"
          />
        </fieldset>

        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-2 rounded focus:ring-2 focus:ring-blue-600 transition"
        />

        <button
          className="bg-blue-500 hover:scale-110 text-white p-2 rounded hover:bg-blue-600 transition"
        >
          Envoyer
        </button>

      </form>

    </div>

  )
}