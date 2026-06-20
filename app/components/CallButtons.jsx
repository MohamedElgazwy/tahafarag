"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";

export default function CallButtons({ serviceName = "استفسار عام" }) {
  const phone = "01002278518"; // رقم الهاتف الرئيسي

  const message = encodeURIComponent(
    `مرحباً مكتب طه فراج 👋 \nأود الاستفسار عن: *${serviceName}*. \nبرجاء تزويدي بالتفاصيل والوقت المطلوب للإنجاز.`
  );

  const whatsappUrl = `https://wa.me/2${phone}?text=${message}`;

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <a
        href={`tel:${phone}`}
        className="flex items-center justify-center gap-2 bg-blue-800 hover:bg-blue-900 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all hover:-translate-y-1 border border-blue-700"
      >
        <FontAwesomeIcon icon={faPhone} />
        <span>اتصال الآن</span>
      </a>
      
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all hover:-translate-y-1"
      >
        <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
        <span>تواصل عبر واتساب</span>
      </a>
    </div>
  );
}