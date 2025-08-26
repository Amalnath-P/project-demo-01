import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">MyWebsite</h1>
        <ul className="flex space-x-6">
          <li><a href="#home" className="hover:text-gray-200">Home</a></li>
          <li><a href="#features" className="hover:text-gray-200">Features</a></li>
          <li><a href="#about" className="hover:text-gray-200">About</a></li>
          <li><a href="#contact" className="hover:text-gray-200">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header
        id="home"
        className="flex-1 flex flex-col justify-center items-center text-center px-6 bg-gray-50"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to <span className="text-blue-600">MyWebsite</span>
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mb-6">
          A modern homepage built with React & Tailwind CSS. Simple, responsive,
          and fast.
        </p>
        <Button 
          className="px-6 py-2 text-lg rounded-xl"
          onClick={() => navigate("/about")}
        >
          Get Started
        </Button>
      </header>

      {/* Features Section */}
      <section id="features" className="py-16 px-8 bg-white">
        <h3 className="text-3xl font-bold text-center mb-12">Features</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <h4 className="text-xl font-semibold mb-2">🚀 Fast</h4>
              <p className="text-gray-600">Optimized for performance and speed.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <h4 className="text-xl font-semibold mb-2">📱 Responsive</h4>
              <p className="text-gray-600">Looks great on all devices.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <h4 className="text-xl font-semibold mb-2">⚡ Easy to Use</h4>
              <p className="text-gray-600">Simple and developer-friendly.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white py-6 text-center">
        <p>© 2025 MyWebsite. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
