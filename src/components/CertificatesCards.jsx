function CertificateCard({ certificate }) {
  return (
    <div className="bg-[#12131A] border border-gray-800/80 rounded-2xl overflow-hidden flex flex-col hover:border-amber-500/50 hover:-translate-y-2 transition duration-300 group shadow-md">
      <div className="relative w-full h-52 bg-zinc-900 overflow-hidden">
        <img
          src={certificate.image}
          alt={certificate.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12131A] via-transparent to-transparent opacity-60" />
      </div>

      <div className="p-5 flex items-center justify-center text-center flex-grow">
        <h3 className="text-gray-100 font-bold text-base sm:text-lg group-hover:text-amber-400 transition duration-300">
          {certificate.name}
        </h3>
      </div>
    </div>
  );
}

export default CertificateCard;
