import ContactInfoCard from "./ContactInfoCard";
import ContactForm from "./ContactForm";
import contactInfo from "./ContactData";

function Contact() {
  return (
    <section className="bg-[var(--color-dark-bg)] px-6 md:px-16 py-16 md:py-20 min-h-screen">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <p className="text-[var(--color-sand-muted)] font-semibold tracking-widest text-sm uppercase mb-2">
          GET IN TOUCH
        </p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Contact Me
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-12 max-w-5xl mx-auto items-stretch md:items-start">
        <div className="flex flex-col gap-4 w-full md:w-72">
          {contactInfo.map((item) => (
            <ContactInfoCard key={item.id} item={item} />
          ))}
        </div>

        <div className="flex-1">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default Contact;
