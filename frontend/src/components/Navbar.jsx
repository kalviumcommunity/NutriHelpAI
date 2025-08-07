import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-100 p-4 shadow-md flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-800">NutriHelp AI</h1>
      <div className="space-x-6 text-blue-800 font-medium">
        <Link to="/chat" className="hover:underline">Chat</Link>
        <Link to="/about" className="hover:underline">About</Link>
      </div>
    </nav>
  );
}
