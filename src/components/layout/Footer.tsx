import Link from "next/link";
import { MapPin, Phone, Mail, Instagram, Facebook, Send } from "lucide-react";

const footerLinks = {
  catalog: [
    { label: "Matraslar", href: "/categories/matraslar" },
    { label: "Krovatlar", href: "/categories/krovatlar" },
    { label: "Divanlar", href: "/categories/divanlar" },
    { label: "Kreslolar", href: "/categories/kreslolar" },
    { label: "Mebel", href: "/categories/mebel" },
  ],
  company: [
    { label: "Biz haqimizda", href: "/about" },
    { label: "Yetkazib berish", href: "/delivery" },
    { label: "Aksiyalar", href: "/sale" },
    { label: "Aloqa", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-12 pb-6">
      <div className="section-container">
        {/* Newsletter */}
        <div className="text-center pb-10 border-b border-gray-800">
          <h3 className="font-display text-xl md:text-2xl text-white mb-2">
            Yangilikdan xabardor bo&apos;ling
          </h3>
          <p className="text-sm text-gray-500 mb-5 max-w-sm mx-auto">
            Yangi kolleksiya va maxsus aksiyalar haqida birinchilar qatorida biling
          </p>
          <form className="flex max-w-sm mx-auto gap-2">
            <input
              type="email"
              placeholder="Email manzilingiz"
              className="flex-1 h-10 px-4 rounded-lg bg-gray-800 border border-gray-700 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              aria-label="Email"
            />
            <button
              type="submit"
              className="h-10 px-4 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-1"
            >
              <Send className="w-4 h-4" />
              Obuna
            </button>
          </form>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-lg font-bold text-white block mb-3">Woodline</span>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              Premium sifatli mebellar bilan uyingizni yangi darajaga ko&apos;taring.
            </p>
            <div className="flex gap-2">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: Send, label: "Telegram" },
              ].map(({ icon: Icon, label }) => (
                <a key={label} href="#" aria-label={label} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-700 text-gray-500 hover:bg-primary-500 hover:border-primary-500 hover:text-white transition-all">
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Katalog</h4>
            <ul className="space-y-2">
              {footerLinks.catalog.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-sm text-gray-500 hover:text-white transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Kompaniya</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-sm text-gray-500 hover:text-white transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Aloqa</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-600" /><span className="text-sm">Toshkent, Yunusobod tumani</span></li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 flex-shrink-0 text-gray-600" /><a href="tel:+998901234567" className="text-sm hover:text-white transition-colors">+998 90 123 45 67</a></li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 flex-shrink-0 text-gray-600" /><a href="mailto:info@woodline.uz" className="text-sm hover:text-white transition-colors">info@woodline.uz</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} Woodline Style. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Maxfiylik</Link>
            <Link href="/terms" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Foydalanish shartlari</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
