import CertificateCard from "./CertificatesCards";
import certificates from "./CertificatesData";

function Certificates() {
  return (
    <section className="bg-[var(--color-dark-bg)] px-6 md:px-16 py-16 md:py-20 min-h-screen">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-[var(--color-sand-muted)] font-semibold tracking-widest text-sm uppercase mb-2">
          ACHIEVEMENTS
        </p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Certificates
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
        {certificates.map((certificate) => (
          <CertificateCard key={certificate.id} certificate={certificate} />
        ))}
      </div>
    </section>
  );
}

export default Certificates;
