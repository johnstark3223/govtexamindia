import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, InfoSection } from "@/components/info-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "/about",
      "About Us | GovtIndiaExam",
      "GovtIndiaExam brings government exam online forms, admit cards, answer keys and results for central and state exams into one simple place.",
    ),
  component: AboutPage,
});

function AboutPage() {
  return (
    <InfoPage
      title="About Us"
      intro="GovtIndiaExam keeps government exam updates in one simple place."
    >
      <InfoSection heading="What we do">
        <p>
          We list online forms, admit cards, answer keys and results for central and state
          government exams, with the important dates beside each one.
        </p>
      </InfoSection>
      <InfoSection heading="Who it is for">
        <p>
          Anyone preparing for a government job in India, from 10th pass to PhD. Choose your
          qualification on the home page and you see only the exams open to you.
        </p>
      </InfoSection>
      <InfoSection heading="How to use it">
        <ul>
          <li>Pick Online Forms, Admit Card, Answer Key or Result.</li>
          <li>Switch between All, Central and State.</li>
          <li>Open an exam to see its dates and details.</li>
          <li>Join our WhatsApp or Telegram channel for alerts.</li>
        </ul>
      </InfoSection>
    </InfoPage>
  );
}
