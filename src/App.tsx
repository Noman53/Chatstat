import { useEffect, useState } from "react";
import type { ComponentType } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";
import ArticlePage from "./components/ArticlePage";
import LegalPage from "./components/LegalPage";
import { ARTICLES } from "./data/articles";
import { LEGAL_PAGES } from "./data/legal";
import Home from "./pages/Home";
import Features from "./pages/Features";
import SolutionsParents from "./pages/SolutionsParents";
import SolutionsSchools from "./pages/SolutionsSchools";
import SolutionsUniversities from "./pages/SolutionsUniversities";
import SolutionsWorkplaces from "./pages/SolutionsWorkplaces";
import SolutionsIntegrators from "./pages/SolutionsIntegrators";
import PricingParents from "./pages/PricingParents";
import PricingSchool from "./pages/PricingSchool";
import PricingUniversities from "./pages/PricingUniversities";
import PricingWorkplaces from "./pages/PricingWorkplaces";
import BookMeeting from "./pages/BookMeeting";
import Careers from "./pages/Careers";
import Faq from "./pages/Faq";
import StartUpGuide from "./pages/StartUpGuide";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import OurStory from "./pages/OurStory";
import { useInteractions } from "./hooks/useInteractions";
import { usePageEffects } from "./hooks/usePageEffects";
import { useLenis } from "./hooks/useLenis";
import { useFooterParallax } from "./hooks/useFooterParallax";

// Hash routing: one distinct route per reference page (49 pages + 404),
// e.g. #/solutions/parents, #/pricing/parents, #/blog/<article-slug>.
const PAGES: Record<string, { title: string; Component: ComponentType }> = {
  "/": { title: "Chatstat | Online Safety & Social Media Monitoring", Component: Home },
  "/features": { title: "Features | Chatstat", Component: Features },
  "/solutions/parents": { title: "Online Safety for Parents | Chatstat", Component: SolutionsParents },
  "/solutions/schools": { title: "Online Safety for K-12 Schools | Chatstat", Component: SolutionsSchools },
  "/solutions/universities-higher-ed": { title: "Protecting Students Online | Chatstat", Component: SolutionsUniversities },
  "/solutions/workplaces": { title: "Workplace Digital Wellbeing & Safety | Chatstat", Component: SolutionsWorkplaces },
  "/solutions/integrators-and-platform-partners": { title: "Integrators & Platform Partners | Chatstat", Component: SolutionsIntegrators },
  "/pricing/parents": { title: "Parent Plans & Pricing | Chatstat", Component: PricingParents },
  "/pricing/school": { title: "School Plans & Pricing | Chatstat", Component: PricingSchool },
  "/pricing/universities": { title: "Universities Plans & Pricing | Chatstat", Component: PricingUniversities },
  "/pricing/workplaces": { title: "Workplaces Plans & Pricing | Chatstat", Component: PricingWorkplaces },
  "/book-a-meeting": { title: "Book a Demo | Chatstat", Component: BookMeeting },
  "/careers-internships": { title: "Careers & Internships | Chatstat", Component: Careers },
  "/learn-more/frequently-asked-questions": { title: "Frequently Asked Questions | Chatstat", Component: Faq },
  "/learn-more/start-up-guide": { title: "Start-up Guide | Chatstat", Component: StartUpGuide },
  "/learn-more/contact": { title: "Contact Us | Chatstat", Component: Contact },
  "/learn-more/blog": { title: "Blog | Chatstat", Component: Blog },
  "/learn-more/our-story": { title: "Our Story | Chatstat", Component: OurStory },
};

function currentRoute(): string {
  let h = location.hash.replace(/^#/, "") || "/";
  if (h.length > 1 && h.endsWith("/")) h = h.slice(0, -1);
  return h;
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    const onHash = () => setRoute(currentRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const page = PAGES[route];
  const article = route.startsWith("/blog/")
    ? ARTICLES.find((a) => a.slug === route.slice("/blog/".length))
    : undefined;
  const legal = LEGAL_PAGES.find((p) => "/" + p.slug === route);
  const title = page?.title ?? article?.title ?? legal?.title ?? "Not Found";
  useEffect(() => {
    document.title = title;
  }, [title]);
  // Six legal pages and the 404 have no class="body" in the reference, so
  // they render in the Webflow base font (Arial, #333) instead of DM Sans.
  const arialBase = (!page && !article && !legal) ||
    (legal !== undefined && legal.slug !== "privacy-policy" && legal.slug !== "cookie-policy");
  useEffect(() => {
    document.body.classList.toggle("font-sans", !arialBase);
    document.body.classList.toggle("text-dark-green", !arialBase);
  }, [arialBase]);

  useInteractions();
  useLenis(page || article || legal ? route : "/404");
  useFooterParallax();
  usePageEffects(route);

  if (!page && !article && !legal) return <NotFound />;
  const PageComponent = page?.Component;
  return (
    <>
      <Header key={"header-" + route} />
      <main id="main-content" key={"page-" + route} className="contents">
        {PageComponent ? (
          <PageComponent />
        ) : article ? (
          <ArticlePage article={article} />
        ) : (
          <LegalPage page={legal!} />
        )}
      </main>
      <Footer key={"footer-" + route} />
    </>
  );
}
