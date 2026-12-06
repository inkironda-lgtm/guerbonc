/* DATOS DE CONTACTO.
   number: formato internacional SIN "+", espacios ni guiones (así lo pide wa.me).
   Los celulares de Argentina llevan 549 + código de área + número. */
window.CONTACT = {
  whatsapp: [
    { label: "Argentina", display: "+54 11 6799 1184",  number: "5491167991184" },
    { label: "Argentina", display: "+54 2214 28-0576",  number: "5492214280576" },
    { label: "España",    display: "+34 603 434 639",   number: "34603434639" }
  ],
  whatsappMessage: "", /* texto que aparece escrito al abrir WhatsApp (opcional) */
  /* Instagram: completar url (por ejemplo "https://www.instagram.com/usuario/") y handle ("@usuario") para activarlo */
  instagram: { handle: "", url: "" },
  /* Email: completar address para activar el enlace mailto */
  email: { address: "" }
};
