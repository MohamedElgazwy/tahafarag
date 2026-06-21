import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCertificate, faMotorcycle, faUserShield, faClock, faHeadset } from "@fortawesome/free-solid-svg-icons";
import CallButtons from "../components/CallButtons";

// ================= METADATA FOR SEO =================
export const metadata = {
  title: "من نحن | مكتب طه فراج للخدمات الحكومية",
  description: "تعرف على مكتب طه فراج بالمنيا، الجهة المعتمدة بترخيص وزارة الاتصالات لتخليص كافة الأوراق والخدمات الحكومية مع ميزة التوصيل للمنزل.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      
      {/* ================= HERO SECTION ================= */}
      <section className="bg-blue-950 py-24 text-center border-b-[6px] border-amber-500 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <span className="inline-block mb-4 text-sm font-bold text-blue-950 bg-amber-500 px-4 py-1.5 rounded-full shadow-md">
            جهة معتمدة وموثوقة
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight drop-shadow-md">
            عن مكتب طه فراج
          </h1>
          <p className="text-blue-100 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto font-medium">
            نحن نضع على عاتقنا مسؤولية إنجاز معاملاتك وأوراقك الحكومية بكل سرعة وأمان، لنرفع عنك عناء الانتظار والروتين، مع تقديم خدمة التوصيل المباشر في محافظة المنيا.
          </p>
        </div>
      </section>

      {/* ================= VISION & MISSION ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          
          {/* رؤيتنا ومهمتنا */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
            <div className="w-14 h-14 bg-blue-100 text-blue-800 rounded-xl flex items-center justify-center text-2xl mb-6 shadow-sm">
              <FontAwesomeIcon icon={faCertificate} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              ترخيص رسمي وموثوقية
            </h2>
            <p className="text-slate-600 leading-relaxed">
              نعمل تحت مظلة القانون بترخيص معتمد من وزارة الاتصالات وتكنولوجيا المعلومات برقم <strong>١٢٥٢ لمجموعة (ب)</strong>. نضمن لك سرية بياناتك وأمان مستنداتك طوال فترة التخليص.
            </p>
          </div>

          {/* التوصيل للمنزل */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center text-2xl mb-6 shadow-sm">
              <FontAwesomeIcon icon={faMotorcycle} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              خدمة التوصيل لباب البيت
            </h2>
            <p className="text-slate-600 leading-relaxed">
              لا حاجة لترك عملك أو منزلك، بمجرد الانتهاء من استخراج أوراقك الرسمية (شهادات، جوازات، سجل تجاري)، يقوم مندوبونا بتسليمها لك يداً بيد أينما كنت في محافظة المنيا.
            </p>
          </div>

        </div>
      </section>

      {/* ================= SUCCESS PARTNERS / SUPPORT ================= */}
      <section className="py-20 bg-blue-50 border-y border-blue-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h4 className="text-amber-600 font-bold mb-2">نحن في خدمتك</h4>
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            دعم متواصل وسرعة في الإنجاز
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-12 text-lg">
            فريق عمل مكتب طه فراج متواجد يومياً من ٩ صباحاً إلى ١٠ مساءً للرد على استفساراتكم والبدء في إجراءاتكم فوراً.
          </p>

          <div className="bg-blue-950 text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="flex items-center gap-4 text-right">
              <div className="w-16 h-16 bg-amber-500 text-blue-950 rounded-full flex items-center justify-center text-3xl shrink-0">
                <FontAwesomeIcon icon={faHeadset} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">هل لديك استفسار عن ورقة معينة؟</h3>
                <p className="text-blue-200 text-sm">
                  أرسل لنا نوع الخدمة المطلوبة وسنوافيك بالرسوم والأوراق المطلوبة للبدء.
                </p>
              </div>
            </div>
           <Link 
              href={`https://wa.me/201124991876?text=${encodeURIComponent("مرحباً مكتب طه فراج، لدي استفسار بخصوص الأوراق والخدمات الحكومية.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-500 hover:bg-amber-600 text-blue-950 font-bold px-8 py-3 rounded-lg transition shrink-0 whitespace-nowrap shadow-md"
            >
              تواصل معنا الآن
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}