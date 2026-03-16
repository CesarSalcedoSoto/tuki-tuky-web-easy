export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/56973819874?text=Hola%20Tuki%20Tuky%2C%20quiero%20hacer%20un%20pedido"
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir a Tuki Tuky por WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center justify-center rounded-full border-2 border-brand-black bg-[#25D366] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.18em] !text-white shadow-[0_16px_30px_rgba(20,20,20,0.22)] transition-transform duration-200 hover:-translate-y-1 hover:!text-white"
    >
      WhatsApp
    </a>
  );
}