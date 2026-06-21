import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faUsersViewfinder, 
  faPassport, 
  faGraduationCap, 
  faStamp, 
  faBriefcase, 
  faShieldHeart,
  faLaptopCode,
  faMotorcycle,
  faPhone,
  faFileSignature
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons"; 
import { governmentServices } from "../data/services";

// ================= METADATA FOR SEO =================
export const metadata = {
  title: "الخدمات المتاحة | مكتب طه فراج للخدمات الحكومية",
  description: "تعرف على القائمة التفصيلية لخدمات السجل المدني، الجوازات، التوثيق، التأمينات، الضرائب، والأوراق التعليمية.",
};

// ربط أسماء الأيقونات بمكونات FontAwesome
const iconMap = {
  faUsersViewfinder: faUsersViewfinder,
  faPassport: faPassport,
  faGraduationCap: faGraduationCap,
  faStamp: faStamp,
  faBriefcase: faBriefcase,
  faShieldHeart: faShieldHeart,
  faFileSignature: faFileSignature,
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
            الخدمات الحكومية بالتفصيل
          </h1>
          <p className="text-blue-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            اختر الخدمة الفرعية التي تحتاجها واضغط عليها للتواصل المباشر عبر الواتساب وإنجازها فوراً.
          </p>
        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {servicesList.map(([slug, service]) => (
              <div 
                key={slug} 
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 relative flex flex-col group"
              >
                {/* Delivery Badge */}
                <div className="absolute top-4 left-4 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-amber-200 z-10">
                  <FontAwesomeIcon icon={faMotorcycle} />
                  <span>توصيل</span>
                </div>

                {/* Service Header */}
                <div className="flex items-center gap-4 mb-6 border-b border-slate-100 pb-4">
                  <div className="w-14 h-14 bg-blue-50 text-blue-800 rounded-xl flex items-center justify-center text-2xl group-hover:bg-blue-800 group-hover:text-white transition-colors duration-300 shrink-0">
                    <FontAwesomeIcon icon={iconMap[service.iconName]} />
                  </div>
                  <h3 className="text-lg font-bold text-blue-950 leading-tight">
                    {service.title}
                  </h3>
                </div>

                {/* Sub-services List */}
                <ul className="space-y-3 flex-grow">
                  {service.subServices.map((sub, index) => (
                    <li key={index}>
                      {/* السطر بالكامل أصبح رابط يوجه للواتساب */}
                      <a
                        href={`https://wa.me/201124991876?text=${encodeURIComponent(`مرحباً مكتب طه فراج، أود الاستفسار عن خدمة: *${service.title}* - (${sub})`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-100 hover:border-blue-300 hover:bg-blue-50 hover:shadow-sm transition-all duration-200 group/link cursor-pointer"
                        title={`طلب ${sub}`}
                      >
                        <span className="text-sm font-bold text-slate-700 group-hover/link:text-blue-900 transition-colors">
                          {sub}
                        </span>
                        
                        {/* الأيقونة داخل الرابط (شكلها ثابت وتتفاعل مع مرور الماوس على كامل السطر) */}
                        <div className="w-8 h-8 bg-green-100 text-green-600 group-hover/link:bg-green-600 group-hover/link:text-white rounded-full flex items-center justify-center transition-colors shadow-sm shrink-0">
                          <FontAwesomeIcon icon={faWhatsapp} className="text-lg" />
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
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