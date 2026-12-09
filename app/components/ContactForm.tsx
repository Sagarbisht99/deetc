import EnquiryForm from "./EnquiryForm";

export default function ContactForm({ phone }: { phone?: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-300 focus-within:border-white/20 sm:p-8">
      <EnquiryForm idPrefix="contact" phone={phone} />
    </div>
  );
}
