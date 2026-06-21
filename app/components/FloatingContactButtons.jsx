"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";

export default function FloatingContactButtons({
  serviceName = "خدمات التخليص الحكومي",
}) {
  const phoneNumber = "01124991876"; 

  const whatsappMessage = `مرحباً مكتب طه فراج 👋\nأود الاستفسار عن: *${serviceName}*`;
  const whatsappLink = `https://wa.me/2${phoneNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const callLink = `tel:+2${phoneNumber}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      
      {/* WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="
          w-14 h-14 rounded-full
          bg-[#25D366] hover:bg-[#1ebe5d]
          flex items-center justify-center
          text-white shadow-2xl
          transition-all duration-300
          hover:scale-110 border-2 border-white
        "
      >
        <FontAwesomeIcon icon={faWhatsapp} className="text-3xl" />
      </a>

      {/* Call Button */}
      <a
        href={callLink}
        aria-label="Call"
        className="
          w-14 h-14 rounded-full
          bg-blue-800 hover:bg-blue-900
          flex items-center justify-center
          text-white shadow-2xl
          transition-all duration-300
          hover:scale-110 border-2 border-white
        "
      >
        <FontAwesomeIcon icon={faPhone} className="text-xl" />
      </a>
    </div>
  );
}