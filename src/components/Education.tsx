export function Education() {
  const education = [
    {
      degree: "PhD – Biotechnology",
      institution: "Saveetha Medical College & Hospital (SIMATS)",
      year: "2025 – Present",
    },
    {
      degree: "M.Tech – Biotechnology",
      institution: "SRM Institute of Science and Technology, Chennai",
      year: "2021 – 2023",
    },
    {
      degree: "B.Tech – Biotechnology",
      institution: "Jeppiaar Engineering College, Chennai",
      year: "2017 – 2021",
    },
  ];

  return (
    <section className="relative w-full bg-[#111111] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h3 className="mb-16 text-3xl font-medium tracking-tight text-white/90">
          Education
        </h3>
        <div className="space-y-8">
          {education.map((item, idx) => (
            <div key={idx} className="flex flex-col md:flex-row md:items-baseline justify-between border-b border-white/10 pb-8 group">
              <div className="flex-1">
                <h4 className="text-xl md:text-2xl font-medium text-white group-hover:text-zinc-300 transition-colors">
                  {item.degree}
                </h4>
                <p className="mt-2 text-zinc-400">{item.institution}</p>
              </div>
              <div className="mt-4 md:mt-0 text-sm font-medium tracking-wider text-zinc-500">
                {item.year}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
