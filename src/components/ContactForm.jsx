import { useState } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--color-teal-deep)]/20 border border-[var(--color-sand-muted)]/20 rounded-2xl p-8 flex flex-col gap-5 w-full backdrop-blur-sm shadow-lg"
    >
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
        placeholder="Enter your name"
        className="bg-[var(--color-dark-bg)] text-white placeholder-gray-400 rounded-lg px-4 py-3 border border-[var(--color-sand-muted)]/15 outline-none focus:border-[var(--color-sand-muted)] focus:ring-1 focus:ring-[var(--color-sand-muted)] transition"
      />

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
        placeholder="Enter your email"
        className="bg-[var(--color-dark-bg)] text-white placeholder-gray-400 rounded-lg px-4 py-3 border border-[var(--color-sand-muted)]/15 outline-none focus:border-[var(--color-sand-muted)] focus:ring-1 focus:ring-[var(--color-sand-muted)] transition"
      />

      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        required
        rows={5}
        placeholder="Enter your message"
        className="bg-[var(--color-dark-bg)] text-white placeholder-gray-400 rounded-lg px-4 py-3 border border-[var(--color-sand-muted)]/15 outline-none focus:border-[var(--color-sand-muted)] focus:ring-1 focus:ring-[var(--color-sand-muted)] transition resize-none"
      ></textarea>

      <button
        type="submit"
        className="bg-[var(--color-sand-muted)] text-[var(--color-dark-bg)] font-bold px-6 py-3.5 rounded-full hover:bg-[#D8C7AD] transition duration-300 shadow-md active:scale-95 cursor-pointer mt-2"
      >
        Send Message
      </button>
    </form>
  );
}

export default ContactForm;
