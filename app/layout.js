import { Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingContactButtons from "./components/FloatingContactButtons";
import Script from "next/script";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
});

// ================= METADATA FOR GLOBAL SEO =================
export const metadata = {
  title: {
    default: "مكتب طه فراج للخدمات الحكومية | إنجاز وتوصيل أوراقك",
    template: "%s | مكتب طه فراج للخدمات الحكومية",
  },
  description:
    "مكتب طه فراج للخدمات الحكومية بترخيص من وزارة الاتصالات وتكنولوجيا المعلومات (مجموعة ب - رقم ١٢٥٢). نوفر خدمة إنجاز الأوراق الحكومية مع توصيلها للمنزل في المنيا.",

  keywords: [
    "مكتب طه فراج",
    "خدمات حكومية المنيا",
    "تخليص أوراق حكومية",
    "استخراج شهادات المنيا",
    "خدمة توصيل الأوراق",
    "وزارة الاتصالات وتكنولوجيا المعلومات"
  ],

  metadataBase: new URL("https://taha-faraj-services.com"), // عدله للدومين الفعلي لاحقاً

  openGraph: {
    title: "مكتب طه فراج للخدمات الحكومية",
    description: "إنجاز كافة الأوراق الحكومية بسرعة وأمان مع خدمة التوصيل للمنزل.",
    url: "https://taha-faraj-services.com",
    siteName: "مكتب طه فراج",
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
        <Navbar />
        {children}
        <Footer />
        
        <FloatingContactButtons phone="01002278518" serviceName="استفسار عام" />

        {/* سكيما البيزنس المحلي لتعزيز محركات البحث */}
        <Script
          id="schema-business"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "مكتب طه فراج للخدمات الحكومية",
              "image": "https://taha-faraj-services.com/logo.jpg",
              "email": "tetofiro22@gmail.com",
              "telephone": ["+201002278518", "+201124991876"],
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Minya",
                "addressCountry": "EG"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"
                ],
                "opens": "09:00",
                "closes": "22:00"
              }
            }),
          }}
        />
      </body>
    </html>
  );
}