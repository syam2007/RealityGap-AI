
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  ShieldCheck,
  FileText,
  Activity,
  Target,
  Eye,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from "lucide-react";

const projects = {
  1: {
    title: "Smart Village Development",
    location: "Andhra Pradesh, India",
    category: "Infrastructure",
    status: "In Progress",
    progress: 65,
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=90",
    description:
      "Monitoring rural infrastructure development, road connectivity, sanitation and essential public facilities.",
    promise:
      "Improve rural infrastructure and provide better access to essential facilities for village communities.",
    report:
      "The project reports progress in infrastructure development and improvements to village facilities.",
    objective:
      "Support sustainable village development through improved infrastructure and essential public services.",
  },
  2: {
    title: "Government School Modernization",
    location: "Telangana, India",
    category: "Education",
    status: "Delayed",
    progress: 35,
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=2200&q=90",
    description:
      "Tracking school infrastructure improvements, classroom facilities and educational development commitments.",
    promise:
      "Improve government school infrastructure and provide better learning environments for students.",
    report:
      "The project reports partial progress in school modernization and facility improvements.",
    objective:
      "Improve the quality of educational infrastructure and learning environments in government schools.",
  },
  3: {
    title: "Rural Drinking Water Project",
    location: "Karnataka, India",
    category: "Water Supply",
    status: "Completed",
    progress: 100,
    image:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=2200&q=90",
    description:
      "Examining public drinking water commitments, supply infrastructure and access to clean water.",
    promise:
      "Improve access to safe drinking water through reliable rural water supply infrastructure.",
    report:
      "The project reports completion of its planned water supply development activities.",
    objective:
      "Improve reliable access to drinking water for rural communities.",
  },
};

function ProjectDetails() {
  const { id } = useParams();
  const project = projects[id];

  if (!project) {
    return (
      <main className="min-h-screen bg-[#050b18] text-white flex items-center justify-center px-6">
        <div className="text-center">
          <AlertTriangle size={48} className="text-cyan-400 mx-auto mb-5" />
          <h1 className="text-3xl font-bold">Project Not Found</h1>
          <p className="text-gray-400 mt-3">
            The requested project could not be found.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 mt-7 bg-cyan-400 text-[#06101e] px-6 py-3 rounded-xl font-bold"
          >
            <ArrowLeft size={18} />
            Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  const statusColor =
    project.status === "Completed"
      ? "text-green-300"
      : project.status === "Delayed"
      ? "text-red-300"
      : "text-cyan-300";

  return (
    <main className="bg-[#050b18] text-white">

      {/* PROJECT HERO */}
      <section className="relative min-h-[720px] flex items-center overflow-hidden">

        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#030914]/80 via-[#030914]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050b18]/95 via-transparent to-[#050b18]/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32 w-full">

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-white bg-black/35 backdrop-blur-lg border border-white/20 px-5 py-3 rounded-full hover:bg-black/55 transition mb-12"
          >
            <ArrowLeft size={18} />
            Back to Projects
          </Link>

          <div className="flex flex-wrap gap-3 mb-7">
            <span className="px-4 py-2 rounded-full bg-cyan-400/20 border border-cyan-300/40 text-cyan-200 backdrop-blur-lg text-sm">
              {project.category}
            </span>

            <span className={`px-4 py-2 rounded-full bg-black/40 border border-white/25 backdrop-blur-lg text-sm ${statusColor}`}>
              {project.status}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold max-w-4xl leading-tight">
            {project.title}
          </h1>

          <p className="flex items-center gap-2 text-gray-100 mt-7 text-lg">
            <MapPin className="text-cyan-300" size={20} />
            {project.location}
          </p>

          <p className="text-gray-100 text-lg max-w-2xl mt-7 leading-relaxed">
            {project.description}
          </p>

          <a
            href="#project-overview"
            className="inline-flex items-center gap-3 mt-10 px-7 py-4 rounded-xl bg-cyan-400 text-[#06101e] font-bold hover:bg-cyan-300 transition"
          >
            Explore Project
            <ArrowRight size={19} />
          </a>

        </div>
      </section>

      {/* PROJECT SNAPSHOT */}
      <section className="relative py-24 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85"
          alt="Development infrastructure"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#050b18]/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

          <div className="text-center mb-14">
            <p className="text-cyan-300 uppercase tracking-[0.25em] text-sm font-semibold mb-4">
              Project Snapshot
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Project at a Glance
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {[
              {
                label: "Reported Progress",
                value: `${project.progress}%`,
                icon: Activity,
              },
              {
                label: "Project Status",
                value: project.status,
                icon: ShieldCheck,
              },
              {
                label: "Sector",
                value: project.category,
                icon: Target,
              },
              {
                label: "Location",
                value: project.location,
                icon: MapPin,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="p-7 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/20 hover:border-cyan-300/50 transition"
                >
                  <Icon size={30} className="text-cyan-300 mb-5" />
                  <p className="text-gray-300 text-sm">{item.label}</p>
                  <h3 className="text-xl font-bold mt-3 break-words">
                    {item.value}
                  </h3>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section
        id="project-overview"
        className="relative py-28 overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2200&q=90"
          alt="Rural development landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#050b18]/85 via-[#050b18]/65 to-[#050b18]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-cyan-300 uppercase tracking-[0.25em] text-sm font-semibold mb-5">
              Project Overview
            </p>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Understanding the
              <span className="text-cyan-400"> Project.</span>
            </h2>

            <p className="text-gray-200 text-lg leading-relaxed mt-7">
              {project.description}
            </p>

            <p className="text-gray-300 leading-relaxed mt-5">
              RealityGap AI aims to connect the project's public
              commitments, official reports and supporting evidence
              to understand its reported progress.
            </p>
          </div>

          <div className="rounded-3xl p-8 md:p-10 bg-black/40 backdrop-blur-xl border border-white/20">

            <Eye size={38} className="text-cyan-300 mb-6" />

            <h3 className="text-2xl font-bold mb-4">
              Project Objective
            </h3>

            <p className="text-gray-200 leading-relaxed">
              {project.objective}
            </p>

            <div className="mt-8 border-t border-white/20 pt-6">
              <p className="text-sm text-gray-400">Project Location</p>
              <p className="text-lg font-semibold mt-2 flex items-center gap-2">
                <MapPin size={18} className="text-cyan-300" />
                {project.location}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* PUBLIC PROMISE */}
      <section className="relative py-28 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=2200&q=90"
          alt="Public planning documents"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#050b18]/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">

          <div className="rounded-3xl bg-black/40 backdrop-blur-xl border border-white/20 p-8 md:p-10">
            <FileText size={38} className="text-cyan-300 mb-6" />

            <p className="text-cyan-300 text-sm uppercase tracking-widest font-semibold mb-4">
              Public Commitment
            </p>

            <h2 className="text-3xl font-bold">
              What Was Promised?
            </h2>

            <p className="text-gray-200 text-lg mt-6 leading-relaxed">
              {project.promise}
            </p>
          </div>

          <div>
            <p className="text-cyan-300 uppercase tracking-[0.25em] text-sm font-semibold mb-5">
              Official Reporting
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              What Was Reported?
            </h2>

            <p className="text-gray-200 text-lg leading-relaxed mt-7">
              {project.report}
            </p>

            <p className="text-gray-300 mt-5 leading-relaxed">
              These statements are illustrative demo content.
              Actual project reports and supporting documents
              must be connected for real verification.
            </p>
          </div>

        </div>
      </section>

      {/* PROGRESS */}
      <section className="relative py-28 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=90"
          alt="Project monitoring workspace"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#050b18]/75" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">

          <div className="text-center mb-14">
            <p className="text-cyan-300 uppercase tracking-[0.25em] text-sm font-semibold mb-4">
              Progress Monitoring
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Reported Project Progress
            </h2>
          </div>

          <div className="rounded-3xl bg-black/40 backdrop-blur-xl border border-white/20 p-8 md:p-14">

            <div className="flex flex-col md:flex-row items-center gap-12">

              <div className="relative w-52 h-52 shrink-0">
                <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                  <circle
                    cx="100"
                    cy="100"
                    r="82"
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="15"
                    fill="none"
                  />

                  <circle
                    cx="100"
                    cy="100"
                    r="82"
                    stroke="#22d3ee"
                    strokeWidth="15"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(project.progress / 100) * 515.22} 515.22`}
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold text-cyan-300">
                    {project.progress}%
                  </span>
                  <span className="text-gray-300 text-sm mt-2">
                    Reported
                  </span>
                </div>
              </div>

              <div className="flex-1">
                <h3 className="text-3xl font-bold">
                  {project.status}
                </h3>

                <p className="text-gray-200 leading-relaxed mt-5">
                  The current demonstration data indicates
                  {` ${project.progress}% `}
                  reported project progress.
                  This percentage represents sample information
                  and should not be treated as independently verified.
                </p>

                <div className="mt-8 flex items-center gap-3 text-cyan-300">
                  <Clock size={20} />
                  <span>Progress monitoring dashboard</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ACCOUNTABILITY */}
      <section className="relative py-28 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2200&q=90"
          alt="Digital verification technology"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#050b18]/85 via-[#050b18]/65 to-[#050b18]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

          <div className="max-w-3xl mb-14">
            <p className="text-cyan-300 uppercase tracking-[0.25em] text-sm font-semibold mb-5">
              Accountability and Transparency
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Connecting Reports with Reality.
            </h2>

            <p className="text-gray-200 mt-6 text-lg leading-relaxed">
              RealityGap AI is designed to compare public commitments,
              official progress reports and available real-world evidence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                icon: FileText,
                title: "Public Promises",
                description:
                  "Identify measurable commitments made by public institutions.",
              },
              {
                icon: Activity,
                title: "Reported Progress",
                description:
                  "Examine official updates and reported achievements.",
              },
              {
                icon: ShieldCheck,
                title: "Evidence Verification",
                description:
                  "Compare reports with supporting evidence and identify potential discrepancies.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl p-8 bg-black/40 backdrop-blur-xl border border-white/20 hover:border-cyan-300/50 transition"
                >
                  <Icon size={36} className="text-cyan-300 mb-6" />
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-gray-300 mt-4 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* EVIDENCE AND REPORTS */}
      <section className="relative py-28 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=90"
          alt="Landscape and public development"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#050b18]/75" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-cyan-300 uppercase tracking-[0.25em] text-sm font-semibold mb-5">
              Evidence and Reports
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Evidence Makes
              <span className="text-cyan-400"> Accountability Possible.</span>
            </h2>

            <p className="text-gray-200 text-lg mt-7 leading-relaxed">
              Supporting documents, official reports and citizen
              submissions can help build a more complete picture
              of project progress.
            </p>
          </div>

          <div className="rounded-3xl bg-black/40 backdrop-blur-xl border border-white/20 p-9">
            <FileText size={42} className="text-cyan-300 mb-6" />

            <h3 className="text-2xl font-bold">
              Evidence Repository
            </h3>

            <p className="text-gray-300 mt-4 leading-relaxed">
              Evidence documents and verification results will appear
              here when the evidence-processing and backend modules
              are integrated.
            </p>

            <div className="mt-7 border border-dashed border-white/30 rounded-2xl p-6 text-center">
              <ShieldCheck size={30} className="mx-auto text-cyan-300 mb-3" />
              <p className="text-gray-300 text-sm">
                Evidence integration pending
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative min-h-[450px] flex items-center overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2200&q=90"
          alt="Modern public architecture"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#050b18]/85 via-[#050b18]/60 to-[#050b18]/35" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center">

          <CheckCircle2 size={42} className="text-cyan-300 mx-auto mb-6" />

          <h2 className="text-4xl md:text-6xl font-bold">
            Bridging the Gap Between
            <span className="block text-cyan-400">
              Promises and Reality.
            </span>
          </h2>

          <p className="text-gray-200 text-lg mt-7 max-w-2xl mx-auto">
            Explore more public projects and discover how
            transparent evidence-based monitoring can improve accountability.
          </p>

          <Link
            to="/projects"
            className="inline-flex items-center gap-3 mt-9 px-8 py-4 rounded-xl bg-cyan-400 text-[#06101e] font-bold hover:bg-cyan-300 transition"
          >
            Explore More Projects
            <ArrowRight size={19} />
          </Link>

        </div>
      </section>

    </main>
  );
}

export default ProjectDetails;
