export function Skills() {
  const customSkills = [
    {
      category: "Molecular Biology",
      items: ["PCR (Polymerase Chain Reaction)", "DNA/RNA Isolation", "PBMC Isolation", "Sanger Sequencing Data Analysis"]
    },
    {
      category: "Biochemistry & Protein",
      items: ["ELISA", "Protein Estimation", "SDS-PAGE", "Western Blotting"]
    },
    {
      category: "Cell Culture",
      items: ["Macrophage Cell Lines", "Fibroblast Cell Lines", "Cancer Cell Lines", "Primary Cell Culture"]
    },
    {
      category: "Core Interests",
      items: ["Drug Delivery Systems", "Hydrogel Engineering", "Nanomedicine", "Cancer Therapeutics", "Wound Healing Biomaterials", "Bioinformatics"]
    }
  ];

  return (
    <section className="relative w-full bg-[#111111] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h3 className="mb-16 text-3xl font-medium tracking-tight text-white/90">
          Core Competencies
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {customSkills.map((skillGroup, idx) => (
            <div key={idx} className="flex flex-col">
              <h4 className="text-lg font-medium text-white mb-6 border-b border-white/10 pb-4">
                {skillGroup.category}
              </h4>
              <ul className="space-y-4">
                {skillGroup.items.map((item, i) => (
                  <li key={i} className="text-sm font-light text-zinc-400 flex items-start">
                    <span className="mr-2 text-zinc-600">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
