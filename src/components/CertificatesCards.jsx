function CertificateCard({ certificate }) {
  return (
    <div className="bg-[var(--color-teal-deep)]/20 border border-[var(--color-sand-muted)]/20 rounded-2xl overflow-hidden flex flex-col hover:border-[var(--color-sand-muted)] hover:-translate-y-2 transition duration-300 group shadow-md backdrop-blur-sm">
      <div className="relative w-full h-52 bg-[#081F25] overflow-hidden">
        <img
          src={certificate.image}
          alt={certificate.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-bg)] via-transparent to-transparent opacity-70" />
      </div>

      <div className="p-5 flex items-center justify-center text-center flex-grow bg-[var(--color-teal-deep)]/10">
        <h3 className="text-gray-100 font-bold text-base sm:text-lg group-hover:text-[var(--color-sand-muted)] transition duration-300">
          {certificate.name}
        </h3>
      </div>
    </div>
  );
}

export default CertificateCard;
