import React from "react";
import "../styles/whatsapp.css";

const WHATSAPP_URL =
  "https://wa.me/543816220535?text=Hola%20Naty,%20quiero%20hacer%20una%20consulta%20sobre%20maquillaje%20y%20peinados";

function WhatsAppFloatingButton() {
  return (
    <a
      href={WHATSAPP_URL}
      className="whatsapp-float"
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <span className="whatsapp-icon">💬</span>
    </a>
  );
}

export default WhatsAppFloatingButton;

