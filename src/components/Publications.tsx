import { ArrowUpRight } from "lucide-react";

export function Publications() {
  const publications = [
    {
      title: "Fabrication and Characterization of Prednisolone-Loaded Chitosan and Oxidized Sodium Alginate Hydrogel for Drug Delivery and its Biological Applications.",
      journal: "Bulletin of Materials Science",
      link: "https://www.ias.ac.in/article/fulltext/boms/047/0148",
      year: "2024"
    },
    {
      title: "Letter to the Editor.",
      journal: "Medical Oncology",
      link: "https://doi.org/10.1007/s12032-024-02503-5",
      year: "2024"
    },
    {
      title: "Research Article.",
      journal: "In Vitro Cellular & Developmental Biology – Animal",
      link: "https://doi.org/10.1007/s11626-024-00996-y",
      year: "2024"
    },
    {
      title: "Research Article.",
      journal: "Next Research – Elsevier",
      link: "https://doi.org/10.1016/j.nexres.2025.101211",
      year: "2025"
    },
    {
      title: "Research Article.",
      journal: "Asian Pacific Journal of Cancer Care",
      link: "https://doi.org/10.31557/APJCC.2025.0.0.00",
      year: "2025"
    },
    {
      title: "Calophyllum inophyllum Derived ZnO Nanoparticles: A Promising Strategy Against Breast Cancer Cell Lines.",
      journal: "JRCD",
      link: "https://jrcd.eu/article/view/calophyllum-inophyllum-derived-zno-nanoparticles-a-promising-strategy-against-breast-cancer-cell-lines-541/",
      year: "2024"
    },
    {
      title: "Cytotoxic Effects of Green Synthesized Superparamagnetic Iron Oxide Nanoparticles on Glioblastoma Multiforme: An In-Vitro Study.",
      journal: "JRCD",
      link: "https://jrcd.eu/article/view/cytotoxic-effects-of-green-synthesized-superparamagnetic-iron-oxide-nanoparticles-spions-on-glioblastoma-multiform-an-in-vitro-study-538/",
      year: "2024"
    }
  ];

  return (
    <section className="relative w-full bg-[#111111] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h3 className="mb-16 text-3xl font-medium tracking-tight text-white/90">
          Selected Publications
        </h3>
        
        <div className="flex flex-col space-y-4">
          {publications.map((pub, idx) => (
            <a
              key={idx}
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col md:flex-row justify-between items-start md:items-center p-6 border border-white/5 rounded-xl hover:border-white/20 transition-all bg-white/[0.01] hover:bg-white/[0.03]"
            >
              <div className="max-w-4xl pr-8">
                <h4 className="text-lg font-medium text-white/90 leading-snug group-hover:text-white">
                  {pub.title}
                </h4>
                <div className="flex items-center gap-3 mt-3">
                  <span className="text-sm font-medium tracking-wider text-zinc-500 uppercase">
                    {pub.journal}
                  </span>
                  <span className="text-zinc-700">•</span>
                  <span className="text-sm text-zinc-500">{pub.year}</span>
                </div>
              </div>
              <div className="mt-4 md:mt-0 p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors hidden md:block">
                <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-white" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
