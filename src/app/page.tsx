import { About, Contact, FeaturedProject, Hero, Highlights, Philosophy, Skills } from "@/components/home/sections";
import { JsonLd } from "@/components/ui/json-ld";
import { profile } from "@/content/profile";
import { seo, visibility } from "@/content/site";
import { pageMetadata, siteUrl } from "@/lib/seo";

export const metadata = pageMetadata({ title: seo.title, description: seo.description, path: "/", absoluteTitle: true });

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "Person",
          name: profile.fullName,
          jobTitle: profile.role,
          url: siteUrl,
          sameAs: [profile.social.github, profile.social.linkedin].filter(Boolean),
        }}
      />
      <Hero />
      {visibility.featuredProject && <FeaturedProject />}
      {visibility.highlights && <Highlights />}
      {visibility.skills && <Skills />}
      {visibility.philosophy && <Philosophy />}
      {visibility.about && <About />}
      {visibility.contact && <Contact />}
    </>
  );
}
