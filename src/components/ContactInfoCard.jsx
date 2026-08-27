function ContactInfoCard({ item }) {
  return (
    <a
      href={item.link}
      target={item.link.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="bg-[var(--color-teal-deep)]/20 border border-[var(--color-sand-muted)]/20 rounded-2xl p-5 flex flex-col gap-1 hover:bg-[var(--color-teal-deep)]/40 hover:border-[var(--color-sand-muted)] hover:-translate-y-1 transition duration-300 cursor-pointer backdrop-blur-sm shadow-md"
    >
      <p className="text-[var(--color-sand-muted)] font-semibold text-sm uppercase tracking-wider">
        {item.label}
      </p>
      <p className="text-gray-200 text-sm font-medium">{item.value}</p>
    </a>
  );
}

export default ContactInfoCard;
