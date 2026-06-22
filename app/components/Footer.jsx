import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faEnvelope, 
  faLocationDot, 
  faPhone, 
  faClock,
  faWallet,
  faMoneyBillTransfer
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

export default function Footer() {
  const services = [
    "خدمات الأحوال المدنية",
    "الجوازات وشهادات التحركات",
    "تصاريح العمل والتجنيد",
    "توثيقات الخارجية والسفارات",
    "الضرائب والسجل التجاري",
    "الخدمات الإلكترونية",
  ];

  return (
    <footer className="bg-blue-950 text-white pt-16 pb-8 border-t-[6px] border-amber-500">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 items-start text-right">
        
        {/* العمود الأول: نبذة وروابط */}
        <div>
          <h3 className="text-xl font-bold text-amber-500 mb-6 border-b border-blue-800 pb-2">مكتب طه فراج</h3>
          <p className="text-blue-100 mb-6 text-sm leading-relaxed">
            جهة معتمدة بترخيص من وزارة الاتصالات وتكنولوجيا المعلومات برقم ١٢٥٢ مجموعة (ب). نقدم خدمات تخليص حكومية موثوقة مع خدمة التوصيل في محافظة المنيا.
          </p>
          <ul className="space-y-3 text-sm font-bold text-blue-200">
            <li><Link href="/" className="hover:text-amber-400 transition-colors">الرئيسية</Link></li>
            <li><Link href="/about" className="hover:text-amber-400 transition-colors">من نحن</Link></li>
            <li><Link href="/services" className="hover:text-amber-400 transition-colors">خدماتنا</Link></li>
            <li><Link href="/contact" className="hover:text-amber-400 transition-colors">اتصل بنا</Link></li>
          </ul>
        </div>

        {/* العمود الثاني: الخدمات المقدمة */}
        <div>
          <h3 className="text-xl font-bold text-amber-500 mb-6 border-b border-blue-800 pb-2">الخدمات المقدمة</h3>
          <ul className="space-y-3 text-sm font-bold text-blue-200">
            {services.map((service, idx) => (
              <li key={idx}>
                <Link href="/services" className="hover:text-amber-400 transition-colors flex items-center gap-2">
                  <span className="text-amber-500 text-xs">■</span> {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* العمود الثالث: بيانات التواصل وطرق الدفع */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-amber-500 mb-6 border-b border-blue-800 pb-2">تواصل معنا</h3>
          
          <div className="flex items-start gap-3 text-blue-100">
            <FontAwesomeIcon icon={faLocationDot} className="mt-1 text-amber-500 w-4" />
            <p className="text-sm font-medium">محافظة المنيا، جمهورية مصر العربية</p>
          </div>

          <div className="flex items-start gap-3 text-blue-100">
            <FontAwesomeIcon icon={faClock} className="mt-1 text-amber-500 w-4" />
            <p className="text-sm font-medium">مواعيد العمل: من 9:00 صباحاً إلى 10:00 مساءً</p>
          </div>

          <div className="flex items-start gap-3 text-blue-100">
            <FontAwesomeIcon icon={faEnvelope} className="mt-1 text-amber-500 w-4" />
            <a href="mailto:tetofiro22@gmail.com" className="text-sm font-medium hover:text-amber-400 transition dir-ltr inline-block">
              tetofiro22@gmail.com
            </a>
          </div>

          {/* أزرار الاتصال */}
          <div className="pt-2 flex flex-col gap-3 max-w-xs">
             <a 
              href="tel:01002278518" 
              className="flex items-center justify-center gap-2 bg-blue-800 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-sm transition dir-ltr border border-blue-700"
            >
              <FontAwesomeIcon icon={faPhone} className="text-sm" />
              <span dir="ltr">0100 227 8518</span>
            </a>

            <a 
              href="tel:01124991876" 
              className="flex items-center justify-center gap-2 bg-blue-800 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-sm transition dir-ltr border border-blue-700"
            >
              <FontAwesomeIcon icon={faPhone} className="text-sm" />
              <span dir="ltr">0112 499 1876</span>
            </a>
          </div>

          {/* قسم طرق الدفع الجديد */}
          <div className="pt-4 mt-6 border-t border-blue-800 max-w-xs">
            <h4 className="text-md font-bold text-amber-500 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faMoneyBillTransfer} />
              طرق الدفع المتاحة
            </h4>
            <div className="space-y-3">
              {/* فودافون كاش */}
              <div className="flex items-center gap-3 bg-blue-900/50 p-3 rounded-lg border border-blue-800">
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white shrink-0 shadow-sm">
                  <FontAwesomeIcon icon={faWallet} className="text-sm" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">ڤودافون كاش</p>
                  <p className="text-xs text-blue-200" dir="ltr">0100 227 8518</p>
                </div>
              </div>

              {/* اتصالات كاش / انستاباي */}
              <div className="flex items-center gap-3 bg-blue-900/50 p-3 rounded-lg border border-blue-800">
                <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white shrink-0 shadow-sm">
                  <FontAwesomeIcon icon={faWallet} className="text-sm" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">اتصالات كاش / انستاباي</p>
                  <p className="text-xs text-blue-200" dir="ltr">0112 499 1876</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* شريط الحقوق السفلي */}
      <div className="border-t border-blue-900 pt-6 mt-8 flex flex-col items-center gap-4 text-center px-6">
        <div className="text-sm text-blue-300 font-medium">
          جميع الحقوق محفوظة © {new Date().getFullYear()} – مكتب طه فراج للخدمات الحكومية
        </div>
        
        {/* حقوق التطوير - Rakmanha */}
        <a 
          href="https://wa.me/218910819777" 
          target="_blank" 
          rel="noopener noreferrer"
          title="تواصل مع المطور عبر واتساب"
          className="text-xs text-blue-400 hover:text-amber-400 font-bold flex items-center gap-2 bg-blue-900/50 px-4 py-2 rounded-full transition-colors cursor-pointer group"
        >
          <span>تم تصميم وتطوير الموقع بواسطة شركة Rakmanha - رقمنها</span>
          <FontAwesomeIcon icon={faWhatsapp} className="text-sm text-green-500 group-hover:text-green-400 transition-colors" />
        </a>
      </div>
    </footer>
  );
}