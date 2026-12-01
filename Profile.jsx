import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Avatar from "boring-avatars";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    profilePic: "",
    role: "",
    enrolledCourses: [],
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "false" || !storedUser) {
      navigate("/login");
      return;
    }

    fetch(`http://localhost:8000/api/user/${storedUser.email}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch user data");
        return res.json();
      })
      .then((data) => {
        setFormData({
          name: data.name || "",
          email: data.email || "",
          profilePic: data.profilePic || "",
          role: data.role || "Student",
          enrolledCourses: data.enrolledCourses || [],
        });
      })
      .catch((err) => {
        console.error("Error fetching user data:", err);
        navigate("/login");
      })
      .finally(() => setIsLoading(false));
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/user/${formData.email}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formData.name, profilePic: formData.profilePic }),
      });

      if (!response.ok) throw new Error("Failed to update profile");

      setIsEditing(false);
      localStorage.setItem("user", JSON.stringify(formData));
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Error updating profile");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-900 text-black dark:text-white">
        Loading...
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-100 dark:bg-zinc-900 text-gray-800 dark:text-white py-16">
        <section className="max-w-4xl mx-auto bg-white dark:bg-zinc-800 shadow-xl rounded-2xl p-8 mt-16">
          <h1 className="text-3xl font-bold text-center text-yellow-500 mb-6">Profile</h1>

          <div className="flex flex-col md:flex-row items-center gap-8">
            {formData.profilePic ? (
              <img
                src={formData.profilePic}
                alt="Profile"
                className="w-28 h-28 rounded-full border-4 border-blue-500 shadow-md"
              />
            ) : (
              <Avatar
                size={112}
                name={formData.name}
                variant="beam"
                colors={["#92A1C6", "#146A7C", "#F0AB3D", "#C271B4", "#C20D90"]}
              />
            )}

            <div className="flex-1">
              <div className="space-y-2">
                <p><strong>Name:</strong> {formData.name}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>Role:</strong> {formData.role}</p>
              </div>

              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="mt-4 bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-2 rounded-lg text-white hover:scale-105 transition-transform"
                >
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-2xl w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Edit Profile</h2>
                  <button onClick={() => setIsEditing(false)} className="text-red-500 text-xl">×</button>
                </div>

                <div className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full p-3 rounded-md bg-gray-100 dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600"
                  />
                  <input
                    type="email"
                    value={formData.email}
                    disabled
                    className="w-full p-3 bg-gray-200 dark:bg-zinc-700 text-gray-500 rounded-md"
                  />
                  <input
                    type="text"
                    name="profilePic"
                    value={formData.profilePic}
                    onChange={handleChange}
                    placeholder="Profile Image URL"
                    className="w-full p-3 rounded-md bg-gray-100 dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600"
                  />
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <h2 className="text-xl font-semibold mt-10 text-yellow-500">Enrolled Courses</h2>
          {formData.enrolledCourses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
              {formData.enrolledCourses.map((course, index) => (
                <div
                  key={index}
                  className="bg-zinc-100 dark:bg-zinc-700 rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow"
                >
                  <img
                    src={course.image}
                    alt={course.courseTitle}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold">{course.courseTitle}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">₹{course.price}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 mt-4">You haven’t enrolled in any courses yet.</p>
          )}
        </section>
      </main>
    </>
  );
};

export default Profile;
