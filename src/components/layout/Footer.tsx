import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = {
  catalog: [
    { label: "Divanlar", href: "/categories/divanlar" },
    { label: "Stollar", href: "/categories/stollar" },
    { label: "Shkaflar", href: "/categories/shkaflar" },
    { label: "Karavotlar", href: "/categories/karavotlar" },
    { label: "Kreslo va stullar", href: "/categories/kreslolar" },
  ],
  company: [
    { label: "Biz haqimizda", href: "/about" },
    { label: "Kolleksiya", href: "/collections" },
    { label: "Yangiliklar", href: "/blog" },
    { label: "Aloqa", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="section-container">
        {/* Newsletter */}
        <div className="text-center py-16 border-b">
          <h3 className="font-display text-2xl md:text-3xl mb-2">
            Yangilikdan xabardor bo&apos;ling
          </h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
            Yangi kolleksiya va maxsus aksiyalar haqida birinchilar qatorida biling
          </p>
          <form className="flex max-w-sm mx-auto gap-2">
            <input
              type="email"
              placeholder="Email manzilingiz"
              className="flex-1 h-10 px-4 rounded-md border bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              aria-label="Email manzil"
            />
            <Button type="submit" size="default">
              <Send className="w-4 h-4 mr-1" />
              Obuna
            </Button>
          </form>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-lg font-bold mb-3 block">
              Woodline
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Premium sifatli mebellar bilan uyingizni yangi darajaga ko&apos;taring.
            </p>
            <div className="flex gap-2">
              {[
                { icon: Instagram, label: "Instagram", href: "#" },
                { icon: Facebook, label: "Facebook", href: "#" },
                { icon: Send, label: "Telegram", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <Button key={label} variant="outline" size="icon" className="h-8 w-8" asChild>
                  <a href={href} aria-label={label}>
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Catalog */}
          <div>
            <h4 className="font-medium text-sm mb-4">Katalog</h4>
            <ul className="space-y-2.5">
              {footerLinks.catalog.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium text-sm mb-4">Kompaniya</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium text-sm mb-4">Aloqa</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Toshkent sh., Yunusobod tumani
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <a href="tel:+998901234567" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  +998 90 123 45 67
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <a href="mailto:info@woodline.uz" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  info@woodline.uz
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 border-t flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Woodline Style. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Maxfiylik
            </Link>
            <Link href="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Foydalanish shartlari
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
