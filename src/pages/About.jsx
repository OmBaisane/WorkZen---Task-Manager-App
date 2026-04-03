import { Link } from "react-router-dom";

function About() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">About WorkZen</h2>

        <p className="text-gray-600 mb-4">
          WorkZen is a simple and powerful task management app built using
          React. It helps users manage their daily tasks efficiently with
          features like add, edit, delete, filter and darkmode.
        </p>

        <div className="text-left mb-4">
          <h3 className="font-semibold text-gray-700 mb-2">Features:</h3>
          <ul className="list-disc list-inside text-gray-600">
            <li>Add, Edit, Delete Tasks</li>
            <li>Mark tasks as Completed / Pending</li>
            <li>Filter tasks ( All / Completed / Pending )</li>
            <li>Dark Mode Support</li>
            <li>Data saved using Local Storage</li>
          </ul>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold text-gray-700">Developer</h3>
          <p className="text-gray-600">Om Dhanraj Baisane</p>
          <p className="text-sm text-gray-500">
            Frontend Devloper ( React / MERN )
          </p>
        </div>

        <Link
          to="/"
          className="inline-block mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 active:scale-95 transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default About;