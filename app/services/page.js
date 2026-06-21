import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faUsersViewfinder, 
  faPassport, 
  faGraduationCap, 
  faStamp, 
  faBriefcase, 
  faShieldHeart,
  faCar,
  faLaptopCode,
  faMotorcycle,
  faPhone
} from "@fortawesome/free-solid-svg-icons";
import { governmentServices } from "../data/services";

// ================= METADATA FOR SEO =================
export const metadata = {
  title: "الخدمات المتاحة | مكتب طه فراج للخدمات الحكومية",
  description: "تشمل خدماتنا السجل المدني، الجوازات، التوثيق، التأمينات، الضرائب، والأوراق التعليمية في المنيا مع خدمة التوصيل للمنزل.",
};

// ربط أسماء الأيقونات بمكونات FontAwesome
const iconMap = {
  faUsersViewfinder: faUsersViewfinder,
  faPassport: faPassport,
  faGraduationCap: faGraduationCap,
  faStamp: faStamp,
  faBriefcase: faBriefcase,
  faShieldHeart: faShieldHeart,
  faCar: faCar,
  faLaptopCode: faLaptopCode,
};

export default function ServicesPage() {
  const servicesList = Object.entries(governmentServices);

  return (
    <main className="min-h-screen bg-slate-50">
      
      {/* ================= HEADER SECTION ================= */}
      <section className="bg-blue-950 py-20 text-center border-b-[6px] border-amber-500">
        <div className="max-w-4xl mx-auto px-6">
          <span className="inline-block bg-amber-500 text-blue-950 font-bold px-4 py-1.5 rounded-full text-sm mb-4">
            ترخيص رقم 1252 لمجموعة (ب)
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            دليلك الشامل للخدمات الحكومية
          </h1>
          <p className="text-blue-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            نقدم في <strong>مكتب طه فراج</strong> مجموعة متكاملة من خدمات التخليص الحكومي. اختر الخدمة التي تحتاجها وسنقوم بإنجازها وتوصيلها إليك أينما كنت.
          </p>
        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesList.map(([slug, service]) => (
              <div 
                key={slug} 
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col group"
              >
                {/* Delivery Badge */}
                <div className="absolute top-4 left-4 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-amber-200">
                  <FontAwesomeIcon icon={faMotorcycle} />
                  <span>توصيل</span>
                </div>

                {/* Service Icon */}
                <div className="w-14 h-14 bg-blue-50 text-blue-800 rounded-xl flex items-center justify-center text-2xl mb-5 group-hover:bg-blue-800 group-hover:text-white transition-colors duration-300">
                  <FontAwesomeIcon icon={iconMap[service.iconName]} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6 text-sm flex-grow">
                  {service.shortDescription}
                </p>

                {/* WhatsApp Button for specific service */}
                <a
                  href={`https://wa.me/201124991876?text=${encodeURIComponent(`مرحباً مكتب طه فراج، أود الاستفسار عن خدمة: ${service.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-700 font-bold hover:text-amber-600 transition-colors mt-auto w-full border-t border-slate-100 pt-4 text-sm"
                >
                  <FontAwesomeIcon icon={faPhone} />
                  <span>اطلب الخدمة الآن</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="bg-blue-50 py-16 text-center border-t border-blue-100">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-950 mb-4">
            لم تجد الخدمة التي تبحث عنها؟
          </h2>
          <p className="text-slate-600 mb-8 text-lg">
            نحن هنا لمساعدتك في كافة الإجراءات الحكومية. تواصل معنا مباشرة وسنقوم بتوجيهك وتخليص أوراقك.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="tel:01002278518" 
              className="bg-blue-800 hover:bg-blue-900 text-white font-bold px-8 py-3 rounded-lg transition shadow-md flex items-center gap-2"
              dir="ltr"
            >
               0100 227 8518 <FontAwesomeIcon icon={faPhone} />
            </a>
            <a 
              href="tel:01124991876" 
              className="bg-blue-800 hover:bg-blue-900 text-white font-bold px-8 py-3 rounded-lg transition shadow-md flex items-center gap-2"
              dir="ltr"
            >
               0112 499 1876 <FontAwesomeIcon icon={faPhone} />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}