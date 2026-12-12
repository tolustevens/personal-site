import ExperienceItem from "@/components/ExperienceItem";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Page from "@/components/Page";
import Nav from "@/components/Nav";
import { Heading, Text } from "@/components/Typography";

export default function Home() {
  return (
    <Page>
      <Nav />
      <Hero />

      <div className="mt-16 max-w-2xl space-y-16 sm:mt-20 sm:space-y-20">
        <section aria-label="About" className="space-y-5">
          <Text>
            Hi, I’m Tolu. I’m a software engineer with five years of experience
            building apps, financial systems and the tools behind them. I enjoy
            working across the stack, from the interface people use to the APIs
            and services that make it work.
          </Text>
          <Text>
            Right now, I’m building Insightful, a mobile app for daily insights
            and reflection. Previously, I worked at Zumo and BC Bitcoin, building
            financial dashboards, backend services and trading automation.
          </Text>
        </section>

        <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-28">
          <Heading id="experience-heading">Experience</Heading>
          <div className="mt-8 space-y-12 sm:mt-10 sm:space-y-14">
            <ExperienceItem
              date="Jan 2026 — Present"
              title="Software Engineer · Insightful"
              href="https://beinsightful.co/"
              description="Built a daily insights app, its backend and admin dashboard. Designed typed APIs with validation and authentication and integrated user accounts and subscriptions."
              tags={[
                "TypeScript",
                "Node.js",
                "React Native",
                "Next.js",
                "MongoDB",
                "REST APIs",
              ]}
            />
            <ExperienceItem
              date="Apr 2022 — Dec 2024"
              title="Software Engineer · Zumo"
              href="https://zumo.co.uk/"
              description="Owned the dashboard migration from Symfony to Next.js. Refactored backend services, built Node.js microservices, improved financial data retrieval and mentored junior engineers."
              tags={["TypeScript", "Node.js", "React", "Next.js", "PostgreSQL", "PHP"]}
            />
            <ExperienceItem
              date="Oct 2020 — Apr 2022"
              title="Software Developer · BC Bitcoin"
              href="https://bcbitcoin.co.uk/"
              description="Pitched, built and deployed automated trading handling over £1M annually. Maintained the website and developed financial APIs, FCA reporting tools and features across the company website."
              tags={["JavaScript", "REST APIs", "PHP", "MySQL",  "Python"]}
            />
          </div>
        </section>
        <Footer />
      </div>
    </Page>
  );
}
