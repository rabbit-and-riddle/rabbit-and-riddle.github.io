import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LanguageProvider, useLanguage } from "@/lib/i18n";
import { SiteLayout } from "@/components/SiteLayout";
import { BrandSymbol } from "@/components/Brand";

function NotFoundComponent() {
  const { text } = useLanguage();
  return (
    <section className="not-found">
      <div className="not-found-rabbit"><BrandSymbol /></div>
      <p className="eyebrow">404 · A WRONG TURNING</p>
      <h1>{text.notFound.title}</h1>
      <p>{text.notFound.body}</p>
      <Link to="/" className="button button-primary">{text.notFound.button}</Link>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="not-found">
      <p className="eyebrow">AN UNEXPECTED RIDDLE</p>
      <h1>This page didn’t open properly.</h1>
      <p>Try the door once more, or return to the beginning.</p>
      <div className="hero-actions"><button className="button button-primary" onClick={() => { router.invalidate(); reset(); }}>Try again</button><Link to="/" className="button button-ghost">Go home</Link></div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Rabbit & Riddle — Game Localization" },
      { name: "description", content: "Independent game localization into Brazilian Portuguese, linguistic review, LQA and technical development." },
      { name: "author", content: "Rabbit & Riddle" },
      { name: "theme-color", content: "#101217" },
      { property: "og:title", content: "Rabbit & Riddle" },
      { property: "og:description", content: "Every world deserves to be understood." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return <QueryClientProvider client={queryClient}><LanguageProvider><SiteLayout /></LanguageProvider></QueryClientProvider>;
}
