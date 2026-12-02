"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import Link from "next/link";
import { motion } from "framer-motion";

const defaultFooter = {
  tagline: "Learn Today - Build Tomorrow",
  contactEmail: "arshathrizvi1010@gmail.com",
  contactPhone: "0757391416",
  contactAddress: "No:19 VTG Karunarathna Mawatha, Rakwana",
  quickLinks: [
    { label: "Courses", href: "/courses" },
    { label: "Exams", href: "/exams" },
    { label: "Leaderboard", href: "/leaderboard" },
  ],
  companyLinks: [
    { label: "About Us", href: "/about" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact Us", href: "/about#contact" },
    { label: "Login", href: "/login" },
  ],
};

export default function FooterContent() {
  const [footer, setFooter] = useState(defaultFooter);
  const [isMobileApp, setIsMobileApp] = useState(false);

  useEffect(() => {
    // Hide footer if running natively inside the Android App
    if (typeof window !== "undefined") {
      const isCapacitor = !!((window as any).Capacitor && (window as any).Capacitor.isNativePlatform());
      setIsMobileApp(isCapacitor);
    }

    getDoc(doc(db, "siteConfig", "footer"))
      .then(snap => {
        if (snap.exists()) setFooter({ ...defaultFooter, ...snap.data() });
      })
      .catch(() => {/* use defaults */});
  }, []);

  if (isMobileApp) {
    return null; // Do not render the footer at all in the Android app
  }

  return (
    <div className="container mx-auto px-4">
      {/* Mobile Layout (Flex Columns) */}
      <div className="flex md:hidden justify-between gap-4 mb-2">
        <div className="w-1/2 flex flex-col gap-3">
          <div>
            <h3 className="font-bold text-lg text-primary mb-1">Brilliant Academy</h3>
            <p className="text-sm text-muted-foreground">{footer.tagline}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-1">Company</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              {footer.companyLinks.map((link, i) => (
                <Link key={i} href={link.href} className="hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="w-1/2 flex flex-col gap-3">
          <div>
            <h4 className="font-semibold mb-1">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              {footer.quickLinks.map((link, i) => (
                <Link key={i} href={link.href} className="hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-1">Contact</h4>
            <p className="text-sm text-muted-foreground">{footer.contactEmail}</p>
            {footer.contactPhone && <p className="text-sm text-muted-foreground mt-1">{footer.contactPhone}</p>}
            {footer.contactAddress && <p className="text-sm text-muted-foreground mt-1">{footer.contactAddress}</p>}
          </div>
        </div>
      </div>

      {/* Desktop Layout (Grid) */}
      <div className="hidden md:grid md:grid-cols-4 gap-6 mb-4">
        <div>
          <h3 className="font-bold text-lg text-primary mb-1">Brilliant Academy</h3>
          <p className="text-sm text-muted-foreground">{footer.tagline}</p>
        </div>
        <div>
          <h4 className="font-semibold mb-1">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            {footer.quickLinks.map((link, i) => (
              <Link key={i} href={link.href} className="hover:text-foreground transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-1">Company</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            {footer.companyLinks.map((link, i) => (
              <Link key={i} href={link.href} className="hover:text-foreground transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-1">Contact</h4>
          <p className="text-sm text-muted-foreground">{footer.contactEmail}</p>
            {footer.contactPhone && <p className="text-sm text-muted-foreground mt-1">{footer.contactPhone}</p>}
            {footer.contactAddress && <p className="text-sm text-muted-foreground mt-1">{footer.contactAddress}</p>}
        </div>
      </div>
      <div className="relative pt-3 mt-4 md:pt-4 md:mt-5">
        <motion.div 
          className="absolute top-0 left-0 h-px bg-[#d4af37]"
          initial={{ width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <div className="text-center text-sm text-muted-foreground">
&copy; {new Date().getFullYear()} Brilliant Academy. All rights reserved.{" "}
          <span className="inline-block sm:ml-2 text-xs">
            Engineered by{" "}
            <a
              href="https://devnivo.shop/web-development-company-sri-lanka"
              target="_blank"
              rel="noopener"
              title="Devnivo — Web Development Company Sri Lanka"
              className="font-semibold text-primary hover:underline"
            >
              Devnivo — Web Development Sri Lanka
            </a>
          </span>
        </div><div className="flex flex-wrap items-center justify-center gap-4 text-xs mt-2"><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link><Link href="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link><Link href="/return-policy" className="hover:text-primary transition-colors">Return Policy</Link><Link href="/cookie-policy" className="hover:text-primary transition-colors">Cookie Policy</Link>
        </div>
      </div>
    </div>
  );
}