import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    title: "Development of Biocompatible Hydrogel-Based Therapeutic Systems for Wound Healing and Anti-Inflammatory Applications",
    category: "PhD Research",
    year: "Present",
  },
  {
    title: "Assessment of therapeutic approaches of polymeric nanoparticle-based drug delivery systems in alleviating inflammation associated with ulcerative colitis",
    category: "M.Tech Research",
    year: "2023",
  },
  {
    title: "Physiological and Molecular Characterization of Sugarcane Varietal Response to Potassium Deficiency",
    category: "B.Tech Research | ICAR",
    year: "2021",
  },
];

export function Projects() {
  return (
    <section className="relative w-full bg-[#111111] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h3 className="mb-16 text-3xl font-medium tracking-tight text-white/90">
          Research Projects
        </h3>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project, idx) => (
            <div
              key={idx}
              className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-md transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.04]"
            >
              <div className="flex items-start justify-between">
                <span className="text-sm font-medium tracking-wider text-zinc-500 uppercase">
                  {project.category}
                </span>
                <ArrowUpRight className="h-5 w-5 text-zinc-600 transition-colors duration-300 group-hover:text-white" />
              </div>

              <div className="mt-16">
                <h4 className="text-xl md:text-2xl font-medium tracking-tight text-white/90 leading-snug">
                  {project.title}
                </h4>
                <p className="mt-4 text-sm text-zinc-500">{project.year}</p>
              </div>

              {/* Decorative subtle glow effect */}
              <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
