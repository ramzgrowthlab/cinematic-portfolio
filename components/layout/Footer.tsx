import { Monogram } from "@/components/ui/Monogram";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer rail-layout">
      <div className="footer-brand">
        <Monogram />
        <p>© {new Date().getFullYear()} {site.name}<br />{site.city}</p>
      </div>
      <nav aria-label="Footer">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href="#hero">Back to top <i aria-hidden="true">↑</i></a>
      </nav>
    </footer>
  );
}
