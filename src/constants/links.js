export const WHATSAPP_PHONE = '5491127475985';
export const WHATSAPP_MESSAGE = 'Hola! Te contacto desde la web de La Fábrica, me interesa recibir más información sobre los planes.';

export const getWhatsAppLink = (context = '') => {
  let message = WHATSAPP_MESSAGE;
  
  if (context === 'planes') {
    message = 'Hola! Estaba viendo los PLANES en la web y me gustaría recibir más información.';
  } else if (context === 'servicios') {
    message = 'Hola! Me interesa saber más sobre los SERVICIOS que ofrecen en La Fábrica.';
  } else if (context === 'contacto') {
    message = 'Hola! Te escribo desde la sección de CONTACTO de la web, tengo una consulta.';
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;
};
