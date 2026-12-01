import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// import dashboardImage from "@/assets/5e4f13ee-425a-4af7-873a-0f5fdd486140.png";
import Spline from "@splinetool/react-spline";
import OurCourses from "@/components/OurCourses";

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      navigate(`/course/search?query=${searchQuery}`);
    }
    setSearchQuery("");
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-zinc-800 to bg-gray-700 dark:from-gray-800 dark:to-gray-900 py-32 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-white text-4xl font-bold mb-4">
            Find the Best Courses for You
          </h1>
          <p className="text-gray-200 dark:text-gray-400 mb-8">
            Discover, Learn, and Upskill with our wide range of expert-led content.
          </p>

          <form
            onSubmit={searchHandler}
            className="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg overflow-hidden max-w-xl mx-auto mb-6"
          >
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Courses"
              className="flex-grow border-none focus-visible:ring-0 px-6 py-3 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
            />
            <Button
              type="submit"
              className="bg-blue-600 dark:bg-blue-700 text-white px-6 py-3 rounded-r-full hover:bg-blue-700 dark:hover:bg-blue-800"
            >
              Search
            </Button>
          </form>

          <Button
            onClick={() => navigate(`/course/search?query=`)}
            className="bg-white dark:bg-gray-800 text-blue-600 rounded-full hover:bg-gray-200"
          >
            Explore Courses
          </Button>
        </div>
      </div>

      {/* Dashboard Highlights Section */}
      <div className="w-full px-6 py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Text Section */}
          <div className="text-left space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Learn from Industry Experts
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Get access to premium content, hands-on resources, and mentorship to take your skills to the next level.
            </p>
            <ul className="text-base text-gray-700 dark:text-gray-400 list-disc pl-5 space-y-1">
              <li>Expert-led video lessons</li>
              <li>Lifetime access with one-time purchase</li>
              <li>Track your progress & earn certificates</li>
              <li>Join a growing learning community</li>
            </ul>
            <Button className="bg-amber-400 hover:bg-amber-500 text-black font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-300">
              Start Learning Now
            </Button>
          </div>

          {/* Visual Section */}
          <div className="flex justify-center md:justify-end h-[500px] md:h-[700px]">
  <div className="w-full h-full">
    <Spline scene="https://prod.spline.design/8WiVOnX8pX6UwJ91/scene.splinecode" className="w-full h-full" />
  </div>
</div>

        </div>
      </div>
      <OurCourses />
      <section className="py-20 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white transition-colors duration-300">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-yellow-500 dark:text-yellow-400">
      Featured Courses
    </h2>
    <p className="text-gray-600 dark:text-gray-300 mt-2">
      Handpicked courses for you to get started.
    </p>

    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { title: "React for Beginners", instructor: "John Doe" },
        { title: "Python for Data Science", instructor: "Jane Smith" },
        { title: "SEO & Digital Marketing", instructor: "Alex Johnson" },
      ].map((course, index) => (
        <div
          key={index}
          className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg shadow-lg transition-colors duration-300"
        >
          <h3 className="text-xl font-semibold dark:text-white text-gray-800">
            {course.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Instructor: {course.instructor}
          </p>
          <button className="mt-4 bg-indigo-600 dark:bg-indigo-500 px-4 py-2 rounded-lg text-white font-medium hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors">
            Enroll Now
          </button>
        </div>
      ))}
    </div>
  </div>
</section>

    </>
  );
};

export default Dashboard;
