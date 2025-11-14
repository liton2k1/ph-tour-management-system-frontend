import Logo from "@/assets/icons/Logo";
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
                  <svg
                    className="size-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 
                      9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 
                      1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 
                      0-1.63.771-1.63 1.562V12h2.773l-.443 
                      2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    />
                  </svg>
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
                  <svg
                    className="size-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.315 2c2.43 0 2.784.013 3.808.06..."
                    />
                  </svg>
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
                  <span className="sr-only">GitHub</span>
                  <svg
                    className="size-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017..."
                    />
                  </svg>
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
