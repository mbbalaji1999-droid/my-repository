export function About() {
  return (
    <section className="relative w-full bg-[#111111] py-24 text-white">
      <div className="mx-auto max-w-4xl px-6 md:px-12 text-center">
        <h3 className="mb-8 text-sm font-medium tracking-[0.2em] text-zinc-500 uppercase">
          Professional Summary
        </h3>
        <p className="text-2xl md:text-4xl leading-relaxed font-light text-zinc-300">
          Dedicated biotechnology researcher with expertise in <span className="text-white font-normal">biomaterials, nanomedicine,</span> and <span className="text-white font-normal">hydrogel-based drug delivery systems</span>. Experienced in molecular biology, cell culture techniques, and experimental biomedical research for translational impact.
        </p>
        <div className="mt-12 flex flex-col items-center space-y-2 text-zinc-400">
          <p>Saveetha Medical College & Hospital</p>
          <p>SIMATS, Chennai, India</p>
        </div>
      </div>
    </section>
  );
}
