import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Globe,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import { CATEGORIES } from "../types/news";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-card border-t border-border mt-12">
      {/* Red accent top bar */}
      <div className="h-1 red-accent-bar w-full" />

      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 border border-[#cc0000] rounded-sm bg-black">
                <Globe size={20} className="text-[#cc0000]" />
              </div>
              <div>
                <div className="font-display font-black text-foreground text-base tracking-tight">
                  CREATIVE VISION 24-7
                </div>
                <div className="text-muted-foreground text-[9px] tracking-[0.18em] uppercase font-body">
                  NEWS • TRUTH • ENTERTAINMENT
                </div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm font-bengali leading-relaxed mb-4">
              বাংলাদেশের বিশ্বস্ত সংবাদ মাধ্যম। সর্বশেষ জাতীয়, আন্তর্জাতিক ও বিনোদন সংবাদ।
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-muted-foreground hover:text-[#cc0000] transition-colors"
                data-ocid="footer.facebook_link"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-muted-foreground hover:text-[#cc0000] transition-colors"
                data-ocid="footer.youtube_link"
              >
                <Youtube size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-muted-foreground hover:text-[#cc0000] transition-colors"
                data-ocid="footer.twitter_link"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-foreground font-bold text-sm mb-4 uppercase tracking-wide font-body border-b border-[#cc0000] pb-2">
              বিভাগসমূহ
            </h4>
            <ul className="space-y-2">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.key}>
                  <Link
                    to={cat.href as "/national"}
                    className="text-muted-foreground hover:text-[#cc0000] text-sm font-bengali transition-colors"
                    data-ocid={`footer.${cat.key}_link`}
                  >
                    {cat.labelBn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-foreground font-bold text-sm mb-4 uppercase tracking-wide font-body border-b border-[#cc0000] pb-2">
              দ্রুত লিংক
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/live-tv"
                  className="text-muted-foreground hover:text-[#cc0000] text-sm font-bengali transition-colors"
                  data-ocid="footer.live_tv_link"
                >
                  সরাসরি সম্প্রচার
                </Link>
              </li>
              <li>
                <Link
                  to="/video-gallery"
                  className="text-muted-foreground hover:text-[#cc0000] text-sm font-bengali transition-colors"
                  data-ocid="footer.video_gallery_link"
                >
                  ভিডিও গ্যালারি
                </Link>
              </li>
              <li>
                <Link
                  to="/talk-show"
                  className="text-muted-foreground hover:text-[#cc0000] text-sm font-bengali transition-colors"
                  data-ocid="footer.talk_show_link"
                >
                  টক শো
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground hover:text-[#cc0000] text-sm font-bengali transition-colors"
                  data-ocid="footer.contact_link"
                >
                  যোগাযোগ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-foreground font-bold text-sm mb-4 uppercase tracking-wide font-body border-b border-[#cc0000] pb-2">
              যোগাযোগ
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-muted-foreground text-sm">
                <MapPin size={14} className="mt-0.5 shrink-0 text-[#cc0000]" />
                <span className="font-bengali">
                  ৪৫ মিডিয়া হাউস, তেজগাঁও, ঢাকা-১২০৮
                </span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Phone size={14} className="shrink-0 text-[#cc0000]" />
                <span className="font-body">+880 2-9876543</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Mail size={14} className="shrink-0 text-[#cc0000]" />
                <span className="font-body">news@creativevision247.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-muted-foreground text-xs font-body">
            © {currentYear} Creative Vision 24-7. সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p className="text-muted-foreground text-xs font-body">
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cc0000] hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
