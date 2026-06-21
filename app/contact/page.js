"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faEnvelope, 
  faPhone, 
  faLocationDot, 
  faClock, 
  faPaperPlane, 
  faHeadset,
  faFileSignature
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", phone: "", service: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone) {
      setSubmitStatus({ success: false, message: "برجاء كتابة الاسم ورقم الهاتف للتواصل." });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // محاكاة إرسال البيانات (يمكنك ربطها بـ API لاحقاً)
      await new Promise((resolve) => setTimeout(resolve, 1500)); 

      setSubmitStatus({ 
        success: true, 
        message: "تم إرسال طلبك بنجاح! سيقوم فريق مكتب طه فراج بالتواصل معك قريباً." 
      });
      setFormData({ name: "", phone: "", service: "" }); 
    } catch (error) {
      setSubmitStatus({ 
        success: false, 
        message: "حدث خطأ غير متوقع، يرجى المحاولة مرة أخرى أو الاتصال بنا مباشرة." 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      
      {/* ================= HERO SECTION ================= */}
      <section className="bg-blue-950 py-24 text-center border-b-[6px] border-amber-500 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <span className="inline-block mb-4 text-sm font-bold text-blue-950 bg-amber-500 px-5 py-2 rounded-full shadow-md">
            نحن هنا لخدمتك
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight drop-shadow-md">
            تواصل مع مكتب طه فراج
          </h1>
          <p className="text-blue-100 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto font-medium">
            فريقنا جاهز للرد على استفساراتك والبدء في تخليص إجراءاتك الحكومية فوراً. اتصل بنا أو اترك بياناتك وسنتواصل معك.
          </p>
        </div>
      </section>

      {/* ================= CONTACT INFO CARDS ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Phone Numbers */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 text-center shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">
                <FontAwesomeIcon icon={faPhone} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">أرقام التواصل</h3>
              <div className="space-y-2 text-slate-600 font-bold">
                <a href="tel:01002278518" className="block hover:text-amber-600 transition" dir="ltr">
                  0100 227 8518
                </a>
                <a href="tel:01124991876" className="block hover:text-amber-600 transition" dir="ltr">
                  0112 499 1876
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 text-center shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                <FontAwesomeIcon icon={faWhatsapp} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">خدمة واتساب</h3>
              <div className="space-y-2 text-slate-600 font-bold">
                <a href="https://wa.me/201124991876" target="_blank" rel="noopener noreferrer" className="block hover:text-green-600 transition" dir="ltr">
                  0112 499 1876
                </a>
              </div>
              <p className="text-sm text-slate-500 mt-3">متاح لإرسال المستندات والاستفسارات</p>
            </div>

            {/* Email */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 text-center shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">البريد الإلكتروني</h3>
              <a href="mailto:tetofiro22@gmail.com" className="text-slate-600 font-medium hover:text-amber-600 transition break-words" dir="ltr">
                tetofiro22@gmail.com
              </a>
            </div>

            {/* Working Hours */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 text-center shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">
                <FontAwesomeIcon icon={faClock} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">ساعات العمل</h3>
              <p className="text-slate-600 font-bold text-lg">
                ٩ صباحاً - ١٠ مساءً
              </p>
              <p className="text-sm text-slate-500 mt-2">نعمل على مدار الأسبوع لخدمتكم</p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= ADDRESS & QUICK FORM ================= */}
      <section className="py-20 bg-blue-50 border-t border-blue-100">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
          
          {/* Address Information */}
          <div>
            <h4 className="text-amber-600 font-bold mb-2 flex items-center gap-2">
              <FontAwesomeIcon icon={faLocationDot} /> المقر الرئيسي
            </h4>
            <h2 className="text-3xl font-bold text-blue-950 mb-8">
              مكتب طه فراج بالمنيا
            </h2>
            
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4 mb-8">
              <div className="text-blue-800 text-2xl mt-1">⚑</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2 text-lg">المنيا</h3>
                <p className="text-slate-600 leading-relaxed">
                  نغطي محافظة المنيا بالكامل، ونوفر خدمة استلام وتوصيل الأوراق الحكومية من وإلى باب منزلك بكل أمان.
                </p>
              </div>
            </div>

            <div className="bg-blue-950 p-6 rounded-xl text-white flex items-center gap-4 shadow-lg border-b-4 border-amber-500">
              <div className="text-amber-500 text-4xl">
                <FontAwesomeIcon icon={faFileSignature} />
              </div>
              <p className="text-sm md:text-base leading-relaxed font-medium">
                بترخيص من وزارة الاتصالات وتكنولوجيا المعلومات برقم <strong>١٢٥٢ مجموعة (ب)</strong>. نضمن لك السرعة والموثوقية في كافة معاملاتك.
              </p>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}