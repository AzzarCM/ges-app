import { useRef, useState } from 'react'
import Swal from 'sweetalert2'
import emailjs from '@emailjs/browser';

export const ContactForm = () => {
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
    <div className="bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Envíanos un <span className='text-global-main-color'>mensaje</span></h2>
        <p className="mt-2 text-2xl font-thin leading-8 text-gray-600">
          Puedes escribirnos para ponernos en contacto contigo
        </p>
      </div>
      <form ref={form} onSubmit={sendEmail} className="mx-auto mt-16 max-w-xl sm:mt-20">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6">
          <div className="sm:col-span-2">
            <label htmlFor="user_name" className="block text-sm font-semibold leading-6 text-gray-900">
              Nombre
            </label>
            <div className="mt-2.5">
              <input
                type="text"
                name="user_name"
                id="user_name"
                autoComplete="name"
                required
                className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="company_name" className="block text-sm font-semibold leading-6 text-gray-900">
              Empresa
            </label>
            <div className="mt-2.5">
              <input
                type="text"
                name="company_name"
                id="company_name"
                autoComplete="organization"
                className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="user_email" className="block text-sm font-semibold leading-6 text-gray-900">
              Email
            </label>
            <div className="mt-2.5">
              <input
                type="email"
                name="user_email"
                id="user_email"
                autoComplete="email"
                required
                className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="phone_number" className="block text-sm font-semibold leading-6 text-gray-900">
              Teléfono de contacto
            </label>
            <div className="relative mt-2.5">
              <input
                type="tel"
                name="phone_number"
                id="phone_number"
                autoComplete="tel"
                className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="block text-sm font-semibold leading-6 text-gray-900">
              Mensaje
            </label>
            <div className="mt-2.5">
              <textarea
                required
                name="message"
                id="message"
                rows={4}
                className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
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
            className="block w-full rounded-md bg-global-main-color px-3.5 py-2.5 text-center text-sm font-semibold text-footer-bg-color shadow-sm hover:bg-global-main-color-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-footer-bg-color disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending ? 'Enviando…' : 'Enviar'}
          </button>
        </div>
      </form>
    </div>
  )
}
