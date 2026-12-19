
import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, ArrowRight } from "lucide-react";

function Projects() {
  const [search, setSearch] = useState("");

  const projects = [
    {
      id: 1,
      title: "Smart Village Development",
      location: "Andhra Pradesh",
      status: "In Progress",
      category: "Infrastructure",
      progress: 65,
    },
    {
      id: 2,
      title: "Government School Modernization",
      location: "Telangana",
      status: "Delayed",
      category: "Education",
      progress: 35,
    },
    {
      id: 3,
      title: "Rural Drinking Water Project",
      location: "Karnataka",
      status: "Completed",
      category: "Water Supply",
      progress: 100,
    },
  ];

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen bg-slate-50 px-4 sm:px-6 py-12">

      {/* Main Container */}
      <div className="w-full max-w-6xl mx-auto">

        {/* Page Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">
            Explore Public Projects
          </h1>

          <p className="text-gray-600 mt-3">
            Track public promises and verify their actual progress.
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full max-w-xl mx-auto flex items-center bg-white border border-gray-300 rounded-lg px-4 py-3">
          <Search className="text-gray-400 shrink-0" size={20} />

          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full ml-3 outline-none bg-transparent"
          />
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="w-full bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
            >

              <span className="text-sm text-blue-700 font-semibold">
                {project.category}
              </span>

              <h2 className="text-xl font-bold mt-3 text-gray-800">
                {project.title}
              </h2>

              <p className="flex items-center gap-2 text-gray-500 mt-3">
                <MapPin size={16} />
                {project.location}
              </p>

              {/* Progress */}
              <div className="mt-5 flex justify-between">
                <span className="text-gray-600">Progress</span>
                <span className="font-bold">{project.progress}%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${project.progress}%` }}
                />
              </div>

              {/* Status */}
              <p className="mt-4 text-sm font-semibold text-gray-700">
                Status: {project.status}
              </p>

              {/* Details Link */}
              <Link
                to={`/projects/${project.id}`}
                className="inline-flex items-center gap-2 mt-5 text-blue-700 font-semibold hover:text-blue-900"
              >
                View Details
                <ArrowRight size={16} />
              </Link>

            </div>
          ))}

        </div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No projects found.
          </p>
        )}

      </div>
    </div>
  );
}

export default Projects;
