import Logo from "@/assets/icons/Logo";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto container space-y-8 px-4 py-16 lg:space-y-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3">
              <Logo />
            </div>

            <p className="mt-4 max-w-xs text-muted-foreground">
              Explore Bangladesh’s most beautiful destinations with curated
              tours, expert guides, and seamless travel experiences.
            </p>

            {/* Social Icons */}
            <ul className="mt-8 flex gap-6">
              {/* Facebook */}
              <li>
                <a
                  href="https://facebook.com"
                  rel="noreferrer"
                  target="_blank"
                  className="text-foreground/80 transition hover:text-foreground"
                >
                  <span className="sr-only">Facebook</span>
                  {/* SVG */}
                  <Facebook />
                </a>
              </li>

              {/* Instagram */}
              <li>
                <a
                  href="https://instagram.com"
                  rel="noreferrer"
                  target="_blank"
                  className="text-foreground/80 hover:text-foreground transition"
                >
                  <span className="sr-only">Instagram</span>
                  <Instagram />
                </a>
              </li>

              {/* GitHub */}
              <li>
                <a
                  href="https://github.com"
                  rel="noreferrer"
                  target="_blank"
                  className="text-foreground/80 hover:text-foreground transition"
                >
                  <span className="sr-only">LinkedIn</span>
                  <Linkedin />
                </a>
              </li>
            </ul>
          </div>

          {/* Menu Sections */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
            {/* Tours */}
            <div>
              <p className="font-medium text-foreground/90">Tours</p>
              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    All Tours
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    Popular Tours
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    Destinations
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    Customize Tour
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="font-medium text-foreground/90">Company</p>
              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <p className="font-medium text-foreground/90">Support</p>
              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    Help Center
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <p className="font-medium text-foreground/90">Legal</p>
              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-foreground/60">
                    Refund Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Travel Explorer. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
