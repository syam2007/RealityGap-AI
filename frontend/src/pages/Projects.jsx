
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  ArrowRight,
  Building2,
  GraduationCap,
  Droplets,
  ShieldCheck,
  Activity,
  Sparkles,
  FolderSearch,
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Smart Village Development",
    location: "Andhra Pradesh, India",
    category: "Infrastructure",
    status: "In Progress",
    progress: 65,
    description:
      "Monitoring rural roads, sanitation, public facilities and infrastructure development.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=90",
    icon: Building2,
  },
  {
    id: 2,
    title: "Government School Modernization",
    location: "Telangana, India",
    category: "Education",
    status: "Delayed",
    progress: 35,
    description:
      "Tracking school infrastructure, classroom facilities and educational commitments.",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1600&q=90",
    icon: GraduationCap,
  },
  {
    id: 3,
    title: "Rural Drinking Water Project",
    location: "Karnataka, India",
    category: "Water Supply",
    status: "Completed",
    progress: 100,
    description:
      "Examining drinking water infrastructure and access to clean water.",
    image:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1600&q=90",
    icon: Droplets,
  },
];

const categories = [
  "All Projects",
  "Infrastructure",
  "Education",
  "Water Supply",
];

function Projects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All Projects");

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All Projects" ||
      project.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="bg-[#050b18] text-white">

      {/* HERO */}
      <section className="relative min-h-[650px] flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=90"
          alt="Modern infrastructure"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#050b18]/75 via-[#050b18]/35 to-[#050b18]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050b18]/90 via-transparent to-[#050b18]/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32 w-full">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/35 backdrop-blur-md border border-cyan-300/40 text-cyan-300 mb-7">
            <FolderSearch size={17} />
            Public Project Monitoring
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
            Explore Public
            <span className="block text-cyan-400">Projects.</span>
          </h1>

          <p className="text-gray-100 text-lg md:text-xl max-w-2xl mt-7 leading-relaxed">
            Discover development projects, examine reported progress
            and connect public promises with real-world evidence.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#project-list"
              className="px-7 py-4 rounded-xl bg-cyan-400 text-[#06101e] font-bold hover:bg-cyan-300 transition flex items-center gap-2"
            >
              Explore Projects <ArrowRight size={19} />
            </a>

            <div className="px-5 py-4 rounded-xl bg-black/35 backdrop-blur-lg border border-white/20 flex items-center gap-2">
              <ShieldCheck className="text-cyan-300" />
              <span>Evidence-focused monitoring</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative min-h-[570px] flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2200&q=90"
          alt="Rural landscape and development"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#06101e]/80 via-[#06101e]/45 to-[#06101e]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050b18]/65 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-cyan-300 uppercase tracking-[0.25em] text-sm font-semibold mb-5">
              Discover and Verify
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              Every Project Has a
              <span className="text-cyan-400"> Story.</span>
            </h2>

            <p className="text-gray-100 text-lg mt-7 leading-relaxed max-w-xl">
              Every development project begins with a public
              commitment. RealityGap AI helps examine what was
              promised, what was reported and what available
              evidence indicates.
            </p>
          </div>

          <div className="rounded-3xl bg-black/35 backdrop-blur-xl border border-white/20 p-8 md:p-10">
            <Activity size={36} className="text-cyan-300 mb-6" />

            <h3 className="text-3xl font-bold">
              From Promises to Evidence
            </h3>

            <p className="text-gray-200 mt-4 leading-relaxed">
              Connect announcements, progress reports and citizen
              evidence to identify potential gaps in public projects.
            </p>

            <div className="mt-8 flex items-center gap-3 text-cyan-300">
              <ShieldCheck size={20} />
              Transparent project analysis
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT DIRECTORY */}
      <section
        id="project-list"
        className="relative py-28 overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=90"
          alt="Architecture and urban development"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#050b18]/65" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <p className="text-cyan-300 uppercase tracking-[0.25em] text-sm font-semibold mb-4">
              Project Directory
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Explore Development Projects
            </h2>

            <p className="text-gray-200 mt-5 max-w-2xl mx-auto">
              Discover projects across infrastructure, education,
              water supply and other public development sectors.
            </p>
          </div>

          {/* SEARCH */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-[#081426]/75 backdrop-blur-xl border border-white/25 focus-within:border-cyan-300 transition">
              <Search className="text-cyan-300" size={21} />

              <input
                type="text"
                placeholder="Search project name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent outline-none text-white placeholder-gray-300"
              />
            </div>
          </div>

          {/* FILTERS */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-3 rounded-full text-sm font-semibold transition backdrop-blur-md ${
                  selectedCategory === category
                    ? "bg-cyan-400 text-[#06101e]"
                    : "bg-black/40 border border-white/25 text-white hover:bg-white/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FULL IMAGE PROJECT CARDS */}
          {filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => {
                const Icon = project.icon;

                return (
                  <article
                    key={project.id}
                    className="group relative h-[510px] rounded-3xl overflow-hidden border border-white/20 shadow-2xl hover:-translate-y-2 hover:border-cyan-300/70 transition duration-500"
                  >
                    {/* Full-card image */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    {/* Image visibility and text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030914]/95 via-[#030914]/35 to-[#030914]/10" />

                    {/* Category */}
                    <div className="absolute top-5 left-5 flex items-center gap-2 px-4 py-2 rounded-full bg-black/45 backdrop-blur-lg border border-white/25 text-sm">
                      <Icon size={17} className="text-cyan-300" />
                      {project.category}
                    </div>

                    {/* Status */}
                    <div
                      className={`absolute top-5 right-5 px-3 py-2 rounded-full text-xs font-bold backdrop-blur-lg border ${
                        project.status === "Completed"
                          ? "bg-green-500/30 border-green-300/40 text-green-200"
                          : project.status === "Delayed"
                          ? "bg-red-500/30 border-red-300/40 text-red-200"
                          : "bg-cyan-500/30 border-cyan-300/40 text-cyan-200"
                      }`}
                    >
                      {project.status}
                    </div>

                    {/* Content directly over image */}
                    <div className="absolute bottom-0 left-0 right-0 p-7">
                      <p className="flex items-center gap-2 text-gray-200 text-sm mb-4">
                        <MapPin size={15} className="text-cyan-300" />
                        {project.location}
                      </p>

                      <h3 className="text-2xl md:text-3xl font-bold leading-tight">
                        {project.title}
                      </h3>

                      <p className="text-gray-200 text-sm mt-4 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mt-7">
                        <div className="flex justify-between text-sm mb-3">
                          <span className="text-gray-200">
                            Reported Progress
                          </span>

                          <span className="font-bold text-cyan-300">
                            {project.progress}%
                          </span>
                        </div>

                        <div className="h-2.5 bg-white/25 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>

                      <Link
                        to={`/projects/${project.id}`}
                        className="mt-7 flex items-center justify-between border-t border-white/30 pt-5 text-cyan-300 font-bold hover:text-white transition"
                      >
                        View Project Details
                        <ArrowRight
                          size={20}
                          className="group-hover:translate-x-2 transition"
                        />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 rounded-3xl bg-black/50 backdrop-blur-xl border border-white/20">
              <Search size={40} className="mx-auto text-cyan-300 mb-4" />
              <h3 className="text-2xl font-bold">No Projects Found</h3>
              <p className="text-gray-300 mt-3">
                Try a different search term or category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* VERIFICATION PROCESS */}
      <section className="relative py-28 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2200&q=90"
          alt="Digital technology network"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#050b18]/75 via-[#050b18]/50 to-[#050b18]/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-cyan-300 uppercase tracking-[0.25em] text-sm font-semibold mb-4">
              RealityGap AI Process
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Beyond Project Reports
            </h2>

            <p className="text-gray-200 max-w-2xl mx-auto mt-5">
              Connect public promises, official reports and available
              evidence to identify potential discrepancies.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {[
              {
                number: "01",
                title: "Collect Promises",
                description:
                  "Identify commitments and measurable targets from public announcements.",
                image:
                  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=90",
              },
              {
                number: "02",
                title: "Analyse Reports",
                description:
                  "Examine official progress reports using AI-powered analysis.",
                image:
                  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=90",
              },
              {
                number: "03",
                title: "Verify Evidence",
                description:
                  "Compare reported achievements with available supporting evidence.",
                image:
                  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=90",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="relative h-[390px] rounded-3xl overflow-hidden border border-white/25 group"
              >
                <img
                  src={step.image}
                  alt={step.title}
                  className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#030914]/90 via-[#030914]/30 to-transparent" />

                <div className="absolute bottom-0 p-8">
                  <span className="text-cyan-300 text-5xl font-bold">
                    {step.number}
                  </span>

                  <h3 className="text-2xl font-bold mt-5">
                    {step.title}
                  </h3>

                  <p className="text-gray-200 mt-4 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative min-h-[500px] flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=90"
          alt="Modern collaborative workspace"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#050b18]/80 via-[#050b18]/55 to-[#050b18]/25" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-28 text-center">
          <Sparkles className="mx-auto text-cyan-300 mb-6" size={36} />

          <p className="text-cyan-300 uppercase tracking-[0.25em] text-sm font-semibold mb-5">
            Transparency Starts Here
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            A Promise Deserves
            <span className="block text-cyan-400">
              To Be Verified.
            </span>
          </h2>

          <p className="text-gray-100 text-lg max-w-2xl mx-auto mt-7">
            Explore public projects and understand the importance
            of connecting promises with real-world evidence.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-3 mt-10 px-8 py-4 rounded-xl bg-cyan-400 text-[#06101e] font-bold hover:bg-cyan-300 transition"
          >
            Discover RealityGap AI
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Projects;
