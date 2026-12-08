import { ArrowUp } from "lucide-react";
import { site } from "@/lib/content";
import { SongketBand } from "../art/Ornaments";
import { Logo } from "../Logo";
import { NAV } from "@/lib/nav";

export function SiteFooter() {
  return (
    <footer className="night bg-night text-mist" data-night>
      <SongketBand />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo tone="dark" />
          <p className="mt-5 max-w-sm font-display text-2xl italic">{site.about.tagline}</p>
          <p className="mt-6 inline-flex rounded-full bg-sun px-4 py-1.5 text-xs font-extrabold tracking-wide text-navy">
            Demo content — fictional organisation
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 text-sm lg:col-span-5">
          <div>
            <h2 className="font-sans text-xs font-extrabold tracking-[0.18em] text-sun uppercase">Explore</h2>
            <ul className="mt-4 grid gap-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-haze hover:text-mist">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-xs font-extrabold tracking-[0.18em] text-sun uppercase">Festival Rantau</h2>
            <ul className="mt-4 grid gap-2.5">
              <li><a href="#tickets" className="text-haze hover:text-mist">Tickets</a></li>
              <li><a href="#programme" className="text-haze hover:text-mist">Programme</a></li>
              <li><a href="#volunteer" className="text-haze hover:text-mist">Volunteer</a></li>
              <li><a href="#stalls" className="text-haze hover:text-mist">Apply for a stall</a></li>
            </ul>
          </div>
        </nav>
        <div className="lg:col-span-2 lg:text-right">
          <a href="#top" className="btn btn-ghost btn-ghost-night text-mist">
            <ArrowUp aria-hidden="true" /> Back to top
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-6 text-sm text-haze">{site.footer.text}</p>
      </div>
    </footer>
  );
}
