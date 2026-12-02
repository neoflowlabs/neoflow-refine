import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NeoFlow Labs (Private) Limited",
  alternateName: "NeoFlow Labs",
  url: "https://www.neoflowlabs.com",
  logo: "https://www.neoflowlabs.com/favicon.png",
  image: "https://www.neoflowlabs.com/og-image.png",
  slogan: "Smart Systems. Smarter Operations.",
  description:
    "Sri Lankan digital solutions company building custom software, workflow automation, dashboards and IoT systems. Official Meta Tech Provider for the WhatsApp Business Platform.",
  foundingDate: "2025-11-30",
  founder: { "@type": "Person", name: "Sanula Amarasinghe", jobTitle: "Founder & CEO" },
  email: "director@neoflowlabs.com",
  telephone: "+94717138604",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gampaha",
    addressRegion: "Western Province",
    addressCountry: "LK",
  },
  areaServed: "LK",
  sameAs: ["https://www.instagram.com/neoflow_labs/", "https://www.tiktok.com/@neoflow.labs"],
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "NeoFlow Labs | Digital Solutions & WhatsApp Automation in Sri Lanka" },
      { name: "description", content: "NeoFlow Labs builds custom software, automation, dashboards and IoT systems around the way your team works. Official Meta Tech Provider in Sri Lanka." },
      { name: "author", content: "NeoFlow Labs" },
      { name: "theme-color", content: "#0a1120" },
      { property: "og:site_name", content: "NeoFlow Labs" },
      { property: "og:title", content: "NeoFlow Labs | Systems built around your team" },
      { property: "og:description", content: "Custom software, automation, dashboards and IoT for Sri Lankan businesses. Official Meta Tech Provider." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.neoflowlabs.com/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:locale", content: "en_LK" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.neoflowlabs.com/og-image.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
    ],
    scripts: [
      {
        src: "https://www.googletagmanager.com/gtag/js?id=G-XSFM6Z91KC",
        async: true,
      },
      {
        children: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-XSFM6Z91KC');`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(ORGANIZATION_SCHEMA),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}