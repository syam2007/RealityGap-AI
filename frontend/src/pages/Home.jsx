
{/* PREMIUM HOW IT WORKS SECTION */}
<section
  id="how-it-works"
  className="relative overflow-hidden bg-[#091a35] px-6 py-24 text-white"
>
  <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

  <div className="relative mx-auto max-w-7xl">

    {/* HEADING */}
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

      <p className="mt-5 leading-8 text-slate-400">
        A structured intelligence process that transforms public
        information and citizen evidence into meaningful verification
        insights.
      </p>
    </div>

    {/* PROCESS CARDS */}
    <div className="relative mt-16 grid gap-7 md:grid-cols-3">

      {/* STEP 1 */}
      <div className="group relative rounded-2xl border border-blue-400/20 bg-gradient-to-b from-[#142b50] to-[#0c1b36] p-8 transition duration-500 hover:-translate-y-2 hover:border-blue-400/60 hover:shadow-[0_20px_50px_rgba(37,99,235,0.12)]">

        <div className="flex items-center justify-between">
          <span className="text-5xl font-black text-blue-400/20">
            01
          </span>
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300">
            <UploadCloud size={29} />
          </div>
        </div>

        <div className="mt-8">
          <span className="text-xs font-bold tracking-[0.2em] text-blue-400">
            STEP ONE
          </span>

          <h3 className="mt-3 text-2xl font-bold">
            Collect Information
          </h3>

          <p className="mt-4 leading-8 text-slate-400">
            Gather public promises, government progress reports and
            citizen-submitted photographs and documents.
          </p>
        </div>

        <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-blue-300">
          <FileText size={17} />
          <span>Promises + Reports + Evidence</span>
        </div>
      </div>

      {/* STEP 2 */}
      <div className="group relative rounded-2xl border border-purple-400/20 bg-gradient-to-b from-[#25204a] to-[#111a38] p-8 transition duration-500 hover:-translate-y-2 hover:border-purple-400/60 hover:shadow-[0_20px_50px_rgba(139,92,246,0.12)]">

        <div className="flex items-center justify-between">
          <span className="text-5xl font-black text-purple-400/20">
            02
          </span>
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
            <BrainCircuit size={29} />
          </div>
        </div>

        <div className="mt-8">
          <span className="text-xs font-bold tracking-[0.2em] text-purple-400">
            STEP TWO
          </span>

          <h3 className="mt-3 text-2xl font-bold">
            Analyse with AI
          </h3>

          <p className="mt-4 leading-8 text-slate-400">
            Extract commitments, examine reported progress and
            analyse supporting evidence to identify inconsistencies.
          </p>
        </div>

        <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-purple-300">
          <ScanSearch size={17} />
          <span>Intelligent Evidence Analysis</span>
        </div>
      </div>

      {/* STEP 3 */}
      <div className="group relative rounded-2xl border border-cyan-400/20 bg-gradient-to-b from-[#103449] to-[#0c2038] p-8 transition duration-500 hover:-translate-y-2 hover:border-cyan-400/60 hover:shadow-[0_20px_50px_rgba(34,211,238,0.12)]">

        <div className="flex items-center justify-between">
          <span className="text-5xl font-black text-cyan-400/20">
            03
          </span>
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
            <ShieldCheck size={29} />
          </div>
        </div>

        <div className="mt-8">
          <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
            STEP THREE
          </span>

          <h3 className="mt-3 text-2xl font-bold">
            Verify Reality
          </h3>

          <p className="mt-4 leading-8 text-slate-400">
            Present evidence-linked findings, highlight potential
            discrepancies and identify projects needing further review.
          </p>
        </div>

        <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-cyan-300">
          <CheckCircle2 size={17} />
          <span>Verification Insights</span>
        </div>
      </div>

    </div>

    {/* BOTTOM PROCESS BANNER */}
    <div className="mt-12 rounded-2xl border border-blue-400/20 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 p-7 text-center md:p-9">

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
        <Activity size={29} />
      </div>

      <h3 className="mt-5 text-xl font-bold md:text-2xl">
        From Information to Accountability
      </h3>

      <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-400">
        Every stage contributes to a transparent process where public
        commitments can be examined against documented progress and
        real-world evidence.
      </p>

    </div>

  </div>
</section>
