import { PiArrowUp } from "react-icons/pi";
import { profile } from "@/data/portfolio";
import SocialLinks from "../ui/SocialLinks";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="shell flex flex-col items-center justify-between gap-4 py-10 text-muted md:flex-row"
    >
      <p>
        &copy; {new Date().getFullYear()} {profile.name}
      </p>
      <SocialLinks />
      <a href="#home" className="link inline-flex items-center gap-1.5 py-2">
        Back to top
        <PiArrowUp aria-hidden />
      </a>
    </footer>
  );
}
