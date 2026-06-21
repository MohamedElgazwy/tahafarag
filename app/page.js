import Image from "next/image";
import Link from "next/link";
import CallButtons from "./components/CallButtons"; // تأكد من صحة مسار المكون
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileSignature, faMotorcycle, faClock, faIdCardClip } from "@fortawesome/free-solid-svg-icons";

// بيانات شريط الثقة
const trustFeatures = [
  { id: 1, icon: faFileSignature, title: "ترخيص رسمي", desc: "ترخيص وزارة الاتصالات رقم ١٢٥٢" },
  { id: 2, icon: faMotorcycle, title: "خدمة توصيل", desc: "أوراقك تصلك حتى باب البيت" },
  { id: 3, icon: faClock, title: "مواعيد مرنة", desc: "من 9 صباحاً حتى 10 مساءً" },
  { id: 4, icon: faIdCardClip, title: "إنجاز سريع", desc: "دقة وسرعة في استخراج المستندات" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
           {/* تأكد من وجود الصورة home-bg.jpg في مجلد public */}
           <Image 
             src="/images/home-bg.jpg" 
             alt="مكتب طه فراج للخدمات الحكومية في المنيا"
             fill
             className="object-cover object-center" 
             quality={100} 
             priority 
           />
          {/* طبقة لونية داكنة فوق الصورة لتوضيح النص */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 to-slate-900/80" /> 
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center mt-12">
          <div className="max-w-4xl mx-auto text-white">
            <span className="inline-block bg-amber-500 text-slate-900 font-bold px-5 py-2 rounded-full text-sm md:text-base mb-6 shadow-lg">
              ترخيص وزارة الاتصالات وتكنولوجيا المعلومات مجموعة (ب)
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight drop-shadow-md">
              مكتب طه فراج للخدمات الحكومية <br />
              <span className="text-amber-400">إنجاز أوراقك بسرعة.. وتوصيلها لباب بيتك</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed font-medium">
              وفر وقتك ومجهودك، نحن نقوم بإنهاء كافة الإجراءات والمستندات الحكومية نيابة عنك في المنيا، مع توفير خدمة التوصيل المباشر حتى يدك.
            </p>
{/* no thing */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-18">
              <CallButtons phone="01124991876" serviceName="استفسار عن خدمة حكومية" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUST BAR ================= */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-10 border border-slate-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-x divide-x-reverse divide-slate-100">
            {trustFeatures.map((feature) => (
              <div key={feature.id} className="text-center px-2">
                <div className="text-blue-700 text-3xl mb-3 flex justify-center">
                  <FontAwesomeIcon icon={feature.icon} />
                </div>
                <h3 className="font-bold text-slate-800 mb-1">{feature.title}</h3>
                <p className="text-sm text-slate-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT US ================= */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h4 className="text-amber-600 font-bold mb-2 flex items-center gap-2">
              <span className="w-8 h-1 bg-amber-500 rounded-full inline-block"></span>
              من نحن
            </h4>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              راحتك هي هدفنا الأساسي في إنجاز المعاملات
            </h2>
            <div className="text-slate-600 text-lg mb-6 leading-relaxed space-y-4">
              <p>
                <strong>مكتب طه فراج للخدمات الحكومية</strong> هو جهة معتمدة بترخيص رقم ١٢٥٢ من وزارة الاتصالات وتكنولوجيا المعلومات. مقرنا في محافظة المنيا ونعمل على تخليص كافة المستندات الحكومية للمواطنين بأعلى درجات الموثوقية والأمان.
              </p>
            </div>
            
            <ul className="space-y-4 mb-8">
              {[
                "خدمة توصيل الأوراق المنجزة إلى باب المنزل لضمان راحتك.",
                "مواعيد عمل ممتدة من 9 صباحاً حتى 10 مساءً لتناسب أوقاتك.",
                "فريق متخصص لتخليص الإجراءات بدقة وتجنب أي أخطاء قانونية.",
              ].map((item, i) => (
                <li key={i} className="flex items-start text-slate-800 font-semibold bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                  <span className="text-blue-700 ml-3 text-lg">✔</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white group bg-blue-900 flex items-center justify-center">
             <div className="text-center text-white p-8">
                <FontAwesomeIcon icon={faFileSignature} className="text-7xl text-amber-500 mb-4" />
                <h3 className="text-3xl font-bold">مكتب طه فراج</h3>
                <p className="mt-2 text-blue-200">للخدمات الحكومية</p>
             </div>
          </div>
        </div>
      </section>

    </main>
  );
}