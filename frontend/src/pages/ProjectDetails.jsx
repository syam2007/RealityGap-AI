
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, ShieldCheck, FileText } from "lucide-react";

function ProjectDetails() {
  const { id } = useParams();

  const projects = [
    {
      id: "1",
      title: "Smart Village Development",
      location: "Andhra Pradesh",
      category: "Infrastructure",
      progress: 65,
      status: "In Progress",
      description: "A development initiative focused on improving village infrastructure and public facilities.",
      promise: "Improve essential village infrastructure.",
    },
    {
      id: "2",
      title: "Government School Modernization",
      location: "Telangana",
      category: "Education",
      progress: 35,
      status: "Delayed",
      description: "An initiative to improve government school facilities and learning environments.",
      promise: "Modernize government school facilities.",
    },
    {
      id: "3",
      title: "Rural Drinking Water Project",
      location: "Karnataka",
      category: "Water Supply",
      progress: 100,
      status: "Completed",
      description: "An initiative to improve access to safe drinking water in rural communities.",
      promise: "Improve rural drinking water access.",
    },
  ];

  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-xl font-semibold text-gray-600">
          Project not found.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-slate-50 px-4 sm:px-6 py-12">

      {/* Main Container */}
      <div className="w-full max-w-4xl mx-auto">

        {/* Back Button */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-blue-700 mb-8 hover:text-blue-900 font-medium"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </Link>

        {/* Project Details Card */}
        <div className="w-full bg-white rounded-2xl shadow-md p-6 sm:p-10">

          <span className="text-blue-700 font-semibold">
            {project.category}
          </span>

          <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mt-3">
            {project.title}
          </h1>

          <p className="flex items-center gap-2 text-gray-500 mt-4">
            <MapPin size={18} />
            {project.location}
          </p>

          {/* Overview */}
          <div className="mt-10">
            <h2 className="text-xl font-bold text-gray-800">
              Project Overview
            </h2>
            <p className="text-gray-600 mt-3 leading-7">
              {project.description}
            </p>
          </div>

          {/* Public Promise */}
          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-800">
              Public Promise
            </h2>
            <p className="text-gray-600 mt-3 leading-7">
              {project.promise}
            </p>
          </div>

          {/* Progress */}
          <div className="mt-10">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-gray-800">
                Reported Progress
              </h2>
              <span className="font-bold text-blue-700">
                {project.progress}%
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>

          {/* Accountability Status */}
          <div className="mt-10 p-6 bg-blue-50 rounded-xl">
            <div className="flex items-center gap-3 text-blue-900 font-bold">
              <ShieldCheck size={24} />
              <h2>Accountability Status</h2>
            </div>

            <p className="mt-3 text-gray-700">
              {project.status}
            </p>
          </div>

          {/* Evidence */}
          <div className="mt-10 border-t border-gray-200 pt-8">
            <h2 className="font-bold text-xl text-gray-800">
              Evidence and Reports
            </h2>

            <p className="text-gray-500 mt-3 leading-7">
              Official reports and citizen evidence will be displayed here when available.
            </p>

            <FileText className="mt-5 text-blue-600" size={32} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
