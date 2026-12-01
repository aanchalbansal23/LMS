import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

function OurCourses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [enrolledCoursesIds, setEnrolledCoursesIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const userEmail = localStorage.getItem('userEmail');
      try {
        const coursesRes = await fetch('http://localhost:8000/api/courses');
        if (!coursesRes.ok) throw new Error('Failed to fetch courses');
        const coursesData = await coursesRes.json();
        setCourses(coursesData);

        if (userEmail) {
          const userRes = await fetch(`http://localhost:8000/api/user/${encodeURIComponent(userEmail)}`);
          if (!userRes.ok) throw new Error('Failed to fetch user data');
          const userData = await userRes.json();

          if (userData?.enrolledCourses) {
            const enrolledIds = new Set(
              userData.enrolledCourses.map((item) => item._id.toString())
            );
            setEnrolledCoursesIds(enrolledIds);
          }
        }
      } catch (error) {
        console.error('❌ Fetch failed:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLearnMore = (course) => {
    navigate('/course-player', { state: course });
  };

  if (loading) {
    return <div className="text-center text-gray-800 dark:text-white py-8">Loading...</div>;
  }

  return (
    <section className="bg-gray-100 dark:bg-zinc-900 text-gray-900 dark:text-white p-6 sm:p-8 md:p-10 lg:p-12 rounded-lg shadow-inner ">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-yellow-500 ">
        Our Courses
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-10/12 mx-auto">
        {courses.map((course) => {
          const isPurchased = enrolledCoursesIds.has(course._id.toString());

          return (
            <div
              key={course._id}
              className="bg-white dark:bg-zinc-800 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-44 object-cover"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                    {course.description}
                  </p>
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between items-center mb-4">
                    {isPurchased ? (
                      <span className="flex items-center gap-2 text-green-500 font-medium">
                        <CheckCircle size={18} /> Enrolled
                      </span>
                    ) : (
                      <span className="text-yellow-500 font-bold">Rs {course.price}</span>
                    )}
                  </div>

                  <button
                    onClick={() =>
                      isPurchased
                        ? handleLearnMore(course)
                        : navigate('/course-details', { state: { course } })
                    }
                    className="w-full py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition duration-300"
                  >
                    {isPurchased ? 'Learn More' : 'Buy Now'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default OurCourses;
