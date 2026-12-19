
import {
  Activity,
  UploadCloud,
  FileText,
  BrainCircuit,
  ScanSearch,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Building2,
  Users,
  TrendingUp,
  Eye,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: FileText,
    title: "Promise Extraction",
    description:
      "Identify and extract measurable commitments from public announcements and documents.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=85",
    color: "blue",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Analysis",
    description:
      "Analyse official reports and compare reported progress with stated commitments.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85",
    color: "purple",
  },
  {
    icon: ScanSearch,
    title: "Evidence Verification",
    description:
      "Examine citizen-submitted documents and photographs for supporting evidence.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
    color: "cyan",
  },
  {
    icon: TrendingUp,
    title: "RealityGap Score",
    description:
      "Highlight potential gaps between promised outcomes and reported progress.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    color: "blue",
  },
  {
    icon: Users,
    title: "Citizen Participation",
    description:
      "Enable citizens to contribute evidence and support public accountability.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85",
    color: "purple",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Insights",
    description:
      "Present evidence-linked findings to help identify projects requiring review.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85",
    color: "cyan",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Collect Information",
    label: "STEP ONE",
    description:
      "Gather public promises, government progress reports and citizen-submitted photographs and documents.",
    detail: "Promises + Reports + Evidence",
    icon: UploadCloud,
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=85",
    color: "blue",
  },
  {
    number: "02",
    title: "Analyse with AI",
    label: "STEP TWO",
    description:
      "Extract commitments, examine reported progress and analyse supporting evidence to identify inconsistencies.",
    detail: "Intelligent Evidence Analysis",
    icon: BrainCircuit,
    image:
      "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=1000&q=85",
    color: "purple",
  },
  {
    number: "03",
    title: "Verify Reality",
    label: "STEP THREE",
    description:
      "Present evidence-linked findings, highlight potential discrepancies and identify projects needing further review.",
    detail: "Verification Insights",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    color: "cyan",
  },
];

const pillars = [
  {
    icon: FileText,
    title: "Public Promises",
    description: "Track announced commitments.",
    color: "text-blue-300",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=700&q=80",
  },
  {
    icon: Building2,
    title: "Official Reports",
    description: "Examine reported progress.",
    color: "text-purple-300",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80",
  },
  {
    icon: Users,
    title: "Citizen Evidence",
    description: "Include real-world observations.",
    color: "text-cyan-300",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80",
  },
  {
    icon: ShieldCheck,
    title: "Accountability",
    description: "Deliver transparent insights.",
    color: "text-blue-300",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=80",
  },
];

function Home() {
  return (
    <main className="min-h-screen bg-[#07152d] text-white">

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden px-6 py-24 md:py-32"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,13,32,0.94), rgba(5,20,42,0.68), rgba(5,13,32,0.35)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=90')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/15 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-200 backdrop-blur-md">
              <Activity size={15} />
              AI-Powered Public Accountability
            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight md:text-7xl">
              RealityGap
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                AI
              </span>
            </h1>

            <h2 className="mt-5 text-xl font-semibold text-slate-100 md:text-2xl">
              Bridging the Gap Between Promises and Reality.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-200">
              An intelligent public accountability platform that connects
              public commitments, official progress reports and real-world
              citizen evidence to identify potential discrepancies.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Explore Projects
                <ArrowRight size={19} />
              </Link>

              <a
                href="#about"
                className="rounded-xl border border-white/40 bg-black/20 px-7 py-4 font-bold text-white backdrop-blur-sm transition hover:border-cyan-400 hover:text-cyan-300"
              >
                Discover More
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/20 pt-7">
              <div>
                <p className="text-sm text-slate-300">Intelligent</p>
                <p className="mt-1 font-bold text-cyan-300">AI Analysis</p>
              </div>
              <div>
                <p className="text-sm text-slate-300">Evidence Based</p>
                <p className="mt-1 font-bold text-blue-300">Verification</p>
              </div>
              <div>
                <p className="text-sm text-slate-300">Citizen Focused</p>
                <p className="mt-1 font-bold text-purple-300">Accountability</p>
              </div>
            </div>
          </div>

          {/* HERO VERIFICATION PANEL */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="relative rounded-3xl border border-blue-300/30 bg-[#10284a]/90 p-7 shadow-2xl backdrop-blur-xl md:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                    Intelligence Overview
                  </p>
                  <h3 className="mt-2 text-xl font-bold">
                    Verification Engine
                  </h3>
                </div>
                <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
                  <BrainCircuit size={30} />
                </div>
              </div>

              <div className="mt-7 space-y-5">
                {[
                  {
                    icon: FileText,
                    title: "Public Commitments",
                    detail: "Promise identification",
                    color: "blue",
                  },
                  {
                    icon: BrainCircuit,
                    title: "AI Intelligence",
                    detail: "Progress and evidence analysis",
                    color: "purple",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Verification Insights",
                    detail: "Evidence-linked findings",
                    color: "cyan",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`flex items-center gap-4 rounded-xl border border-${item.color}-400/20 bg-${item.color}-500/10 p-4`}
                    >
                      <div className={`rounded-lg bg-${item.color}-500/20 p-3 text-${item.color}-300`}>
                        <Icon size={23} />
                      </div>
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-400">
                          {item.detail}
                        </p>
                      </div>
                      <CheckCircle2 className="ml-auto text-cyan-300" size={20} />
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 rounded-xl border border-white/10 bg-[#091a35] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">
                    Accountability Process
                  </span>
                  <Eye size={19} className="text-cyan-300" />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-blue-500" />
                  <div className="h-2 flex-1 rounded-full bg-purple-500" />
                  <div className="h-2 flex-1 rounded-full bg-cyan-400" />
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  Collect → Analyse → Verify
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="relative overflow-hidden px-6 py-24"
        style={{
          backgroundImage:
            "linear-gradient(rgba(5,17,37,0.86), rgba(5,17,37,0.90)), url('https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2000&q=90')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-cyan-400">
              About Our Platform
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">
              Making Public
              <span className="block text-cyan-300">
                Commitments Accountable.
              </span>
            </h2>

            <p className="mt-7 leading-8 text-slate-200">
              Public institutions announce development projects and
              commitments, but the difference between promised outcomes
              and actual progress is not always clear.
            </p>

            <p className="mt-5 leading-8 text-slate-200">
              RealityGap AI brings together public promises, official
              reports and citizen evidence. Using AI-powered analysis,
              it identifies possible inconsistencies and generates
              transparent, evidence-linked insights.
            </p>

            <Link
              to="/projects"
              className="mt-8 inline-flex items-center gap-2 font-bold text-cyan-300 transition hover:gap-4"
            >
              Explore public projects <ArrowRight size={18} />
            </Link>
          </div>

          <div className="group relative min-h-[420px] overflow-hidden rounded-3xl border border-cyan-400/30 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=90"
              alt="Urban public infrastructure"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061329]/95 via-[#061329]/20 to-transparent" />

            <div className="absolute bottom-0 left-0 p-8">
              <span className="rounded-full border border-cyan-300/30 bg-cyan-400/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-200 backdrop-blur-md">
                Public Development
              </span>
              <h3 className="mt-4 text-2xl font-extrabold md:text-3xl">
                Turning Public Commitments into Measurable Progress
              </h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-slate-200">
                Connecting reported achievements with evidence from the
                real world.
              </p>
            </div>
          </div>
        </div>

        {/* PLATFORM PILLARS */}
        <div className="relative mx-auto mt-16 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative min-h-[260px] overflow-hidden rounded-2xl border border-white/20 shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061329] via-[#061329]/55 to-[#061329]/10" />
                <div className="relative flex min-h-[260px] flex-col justify-end p-6">
                  <Icon size={30} className={item.color} />
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-200">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        className="relative overflow-hidden px-6 py-24"
        style={{
          backgroundImage:
            "linear-gradient(rgba(5,15,34,0.83), rgba(5,15,34,0.90)), url('https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=90')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-cyan-400">
              Platform Capabilities
            </span>
            <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">
              Powerful Features for
              <span className="block text-cyan-300">
                Public Accountability
              </span>
            </h2>
            <p className="mt-5 leading-8 text-slate-200">
              Intelligent tools that connect commitments, evidence and
              progress to reveal meaningful verification insights.
            </p>
          </div>

          {/* SIX IMAGE-RICH FEATURES */}
          <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              const colorClasses = {
                blue: "border-blue-300/30 bg-blue-500/20 text-blue-200",
                purple: "border-purple-300/30 bg-purple-500/20 text-purple-200",
                cyan: "border-cyan-300/30 bg-cyan-500/20 text-cyan-200",
              };

              return (
                <div
                  key={feature.title}
                  className="group relative min-h-[420px] overflow-hidden rounded-2xl border border-white/20 shadow-xl transition duration-500 hover:-translate-y-2 hover:border-cyan-400/60 hover:shadow-cyan-950/40"
                >
                  <img
                    src={feature.image}
                    alt={feature.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061329] via-[#07172b]/60 to-[#07172b]/10" />

                  <div className="relative flex min-h-[420px] flex-col justify-between p-7">
                    <div className="flex items-start justify-between">
                      <span className="rounded-lg border border-white/30 bg-black/35 px-3 py-2 text-sm font-black tracking-widest text-white backdrop-blur-md">
                        0{index + 1}
                      </span>

                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border backdrop-blur-md ${colorClasses[feature.color]}`}
                      >
                        <Icon size={25} />
                      </div>
                    </div>

                    <div>
                      <div className="mb-3 h-1 w-12 rounded-full bg-cyan-400 transition-all duration-500 group-hover:w-20" />
                      <h3 className="text-2xl font-extrabold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-4 leading-7 text-slate-200">
                        {feature.description}
                      </p>
                      <div className="mt-6 flex items-center gap-2 text-sm font-bold text-cyan-300">
                        Platform Capability <ArrowRight size={17} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section
        id="how-it-works"
        className="relative overflow-hidden px-6 py-24 text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(5,17,37,0.80), rgba(5,17,37,0.91)), url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2000&q=90')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              <Activity size={15} />
              Our Process
            </span>

            <h2 className="mt-6 text-3xl font-extrabold md:text-5xl">
              How RealityGap AI
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Works.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-slate-200">
              A structured intelligence process that transforms public
              information and citizen evidence into meaningful verification
              insights.
            </p>
          </div>

          <div className="mt-16 grid gap-7 md:grid-cols-3">
            {processSteps.map((step) => {
              const Icon = step.icon;

              const colors = {
                blue: "text-blue-300 border-blue-300/30",
                purple: "text-purple-300 border-purple-300/30",
                cyan: "text-cyan-300 border-cyan-300/30",
              };

              return (
                <div
                  key={step.number}
                  className="group relative min-h-[480px] overflow-hidden rounded-2xl border border-white/20 shadow-xl transition duration-500 hover:-translate-y-2 hover:border-cyan-400/50"
                >
                  <img
                    src={step.image}
                    alt={step.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061329] via-[#07172b]/55 to-[#07172b]/10" />

                  <div className="relative flex min-h-[480px] flex-col p-7">
                    <div className="flex items-center justify-between">
                      <span className="text-5xl font-black text-white/80">
                        {step.number}
                      </span>

                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-xl border bg-black/30 backdrop-blur-md ${colors[step.color]}`}
                      >
                        <Icon size={29} />
                      </div>
                    </div>

                    <div className="mt-auto">
                      <span
                        className={`text-xs font-black tracking-[0.2em] ${colors[step.color].split(" ")[0]}`}
                      >
                        {step.label}
                      </span>

                      <h3 className="mt-3 text-2xl font-extrabold">
                        {step.title}
                      </h3>

                      <p className="mt-4 leading-8 text-slate-200">
                        {step.description}
                      </p>

                      <div
                        className={`mt-7 flex items-center gap-2 border-t border-white/20 pt-5 text-sm font-semibold ${colors[step.color].split(" ")[0]}`}
                      >
                        <CheckCircle2 size={18} />
                        <span>{step.detail}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-blue-400/30 bg-[#102442]/80 p-7 text-center backdrop-blur-md md:p-9">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-300">
              <Activity size={29} />
            </div>

            <h3 className="mt-5 text-xl font-bold md:text-2xl">
              From Information to Accountability
            </h3>

            <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-200">
              Every stage contributes to a transparent process where public
              commitments can be examined against documented progress and
              real-world evidence.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section
        className="relative overflow-hidden px-6 py-24"
        style={{
          backgroundImage:
            "linear-gradient(rgba(5,13,32,0.82), rgba(5,13,32,0.90)), url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=90')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative mx-auto max-w-5xl rounded-3xl border border-cyan-400/30 bg-[#081a35]/55 px-7 py-16 text-center shadow-2xl backdrop-blur-sm md:px-14">
          <ShieldCheck size={42} className="mx-auto text-cyan-300" />

          <h2 className="mt-6 text-3xl font-extrabold md:text-4xl">
            Every Promise Deserves Verification.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-200">
            Explore public projects and discover how evidence-based
            intelligence can support greater accountability.
          </p>

          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Explore Projects <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
