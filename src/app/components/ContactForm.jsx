import { useRef, useState } from 'react'
import Swal from 'sweetalert2'
import emailjs from '@emailjs/browser';

// Only the form: the contact page places it next to the contact details.
export const ContactFields = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const { isConfirmed } = await Swal.fire({
      title: "Estás a punto de enviar el mensaje",
      text: "¡Nos pondremos en contacto lo más pronto posible!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#fcc26c",
      customClass: { confirmButton: "!text-footer-bg-color" },
      cancelButtonColor: "#d33",
      confirmButtonText: "Enviar",
      cancelButtonText: "Cancelar"
    });
    if (!isConfirmed) return;

    setIsSending(true);
    try {
      // Honeypot: people never see this field, so only bots fill it in.
      if (form.current.elements.ges_extra.value) throw new Error('Honeypot filled');

      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_S_ID,
        import.meta.env.VITE_EMAILJS_T_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_P_ID);
      form.current?.reset();
      Swal.fire({
        title: "¡Enviado!",
        text: "Muchas gracias por confiar en nosotros.",
        icon: "success"
      });
    } catch (error) {
      console.error(error);
      // The form keeps what the visitor typed, so they can retry.
      Swal.fire({
        icon: "error",
        title: "No se pudo enviar",
        text: "Tu mensaje sigue en el formulario. Inténtalo de nuevo o escríbenos por WhatsApp al +503 7676-5329.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form ref={form} onSubmit={sendEmail}>
      <div className="grid grid-cols-1 gap-x-8 gap-y-6">
        <div className="sm:col-span-2">
          <label htmlFor="user_name" className="block font-medium text-footer-bg-color">
            Nombre
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="user_name"
              id="user_name"
              autoComplete="name"
              required
              className="ges-input"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="company_name" className="block font-medium text-footer-bg-color">
            Empresa
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="company_name"
              id="company_name"
              autoComplete="organization"
              className="ges-input"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="user_email" className="block font-medium text-footer-bg-color">
            Email
          </label>
          <div className="mt-2">
            <input
              type="email"
              name="user_email"
              id="user_email"
              autoComplete="email"
              required
              className="ges-input"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="phone_number" className="block font-medium text-footer-bg-color">
            Teléfono de contacto
          </label>
          <div className="relative mt-2">
            <input
              type="tel"
              name="phone_number"
              id="phone_number"
              autoComplete="tel"
              className="ges-input"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block font-medium text-footer-bg-color">
            Mensaje
          </label>
          <div className="mt-2">
            <textarea
              required
              name="message"
              id="message"
              rows={4}
              className="ges-input"
            />
          </div>
        </div>
      </div>
      <div className="hidden" aria-hidden="true">
        <input type="text" name="ges_extra" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="mt-10">
        <button
          type="submit"
          disabled={isSending}
          className="ges-btn ges-focus w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSending ? 'Enviando…' : 'Enviar'}
        </button>
      </div>
    </form>
  )
}

export const ContactForm = () => (
  <section className="bg-white py-20 sm:py-28">
    <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-6 lg:grid-cols-2 lg:px-8">
      <div>
        <h2 className="ges-h2 text-footer-bg-color">Envíanos un mensaje</h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-gray-600">
          Cuéntanos qué necesitas y nos pondremos en contacto contigo. Si prefieres,{' '}
          <a href="https://wa.me/50376765329" target="_blank" rel="noreferrer" className="ges-link ges-focus font-medium">
            escríbenos por WhatsApp
          </a>
          .
        </p>
      </div>
      <ContactFields />
    </div>
  </section>
)
