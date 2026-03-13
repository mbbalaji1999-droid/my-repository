import { FileText, ArrowUpRight } from "lucide-react";

export function Certifications() {
  const certifications = [
    {
      title: "Winner Certificate",
      fileName: "Winner_Certificate_Balaji_MB.pdf",
      type: "pdf",
    },
    {
      title: "BIO-AI Workshop – AI in Biology",
      fileName: "Balaji M B - certificate.jpg",
      type: "image",
    },
    {
      title: "Oral Presentation – SAAGECON 2026",
      fileName: "Oral_Presentation_Certificate_Balaji_MB.pdf",
      type: "pdf",
    },
    {
      title: "Delegate Participation – SAAGECON 2026",
      fileName: "Participation_Certificate_Balaji_MB.pdf",
      type: "pdf",
    },
    {
      title: "Sanger's Data Analysis Workshop",
      fileName: "SPX_BCC_SDA_013.pdf",
      type: "pdf",
    },
    {
      title: "Mr. Balaji M B",
      fileName: "Mr. Balaji M B.pdf",
      type: "pdf",
    },
  ];

  return (
    <section className="relative w-full bg-[#111111] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h3 className="mb-16 text-3xl font-medium tracking-tight text-white/90">
          Certifications & Documents
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => {
            const basePath = process.env.NODE_ENV === 'production' ? '/portfoliofww' : '';
            return (
              <a
                key={idx}
                href={`${basePath}/certificates/${cert.fileName}`}
                target="_blank"
                rel="noopener noreferrer"
            );
          })}
        </div>
      </div>
    </section>
  );
}
