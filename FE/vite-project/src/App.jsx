
import { useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/feedback", {
        name,
        message,
      });

      alert("Feedback submitted!");
      setName("");
      setMessage("");
    } catch (e) {
      alert("Error submitting feedback");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-orange-300 to-orange-500 flex items-center justify-center">
      
      <form
        onSubmit={handleSubmit}
        className="bg-green-500 w-96 p-8 rounded-2xl shadow-lg flex flex-col gap-5"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800">
          Feedback Form
        </h1>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <textarea
          placeholder="Your Feedback"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg h-24 resize-none focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <button
          type="submit"
          className="bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
        >
          Submit
        </button>
      </form>

    </div>
  );
}

export default App;