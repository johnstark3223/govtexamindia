import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, InfoSection } from "@/components/info-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "/privacy-policy",
      "Privacy Policy | GovtIndiaExam",
      "How GovtIndiaExam handles visitor information: what is recorded when you visit, the one hosting cookie, and the outside services the site uses.",
    ),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <InfoPage
      title="Privacy Policy"
      intro="What GovtIndiaExam records when you visit, and what it does not."
    >
      <InfoSection heading="Visitor statistics">
        <p>
          We use Lovable's visitor analytics to see how the site is used. It uses no cookies, stores
          nothing on your device, does not keep IP addresses and does not identify you. Lovable
          collects this data for us.{" "}
          <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
            Lovable's privacy policy
          </a>{" "}
          explains how it handles it.
        </p>
        <p>It records:</p>
        <ul>
          <li>the pages visited and where visitors came from;</li>
          <li>country, browser, operating system and device type;</li>
          <li>how long visitors stay and how fast pages load;</li>
          <li>errors;</li>
          <li>which buttons and links are clicked.</li>
        </ul>
        <p>Detailed data is kept for 90 days and daily summaries for a year.</p>
        <p>
          We record clicks and other actions for every visitor, unless your browser sends a Global
          Privacy Control signal. We count basic visit statistics for every visitor: pages visited,
          time on page, page speed and errors. This uses no cookies and doesn't identify you.
        </p>
      </InfoSection>
      <InfoSection heading="Cookies">
        <p>
          Our hosting provider sets one strictly necessary cookie. It makes sure every page you load
          comes from the same version of the site. It holds no information about you and expires
          within 7 days.
        </p>
      </InfoSection>
      <InfoSection heading="Fonts">
        <p>
          The site's typeface is loaded from Google Fonts, so your browser connects to Google's
          servers to fetch it.{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            Google's privacy policy
          </a>{" "}
          explains how Google handles that request.
        </p>
      </InfoSection>
      <InfoSection heading="Login and Register">
        <p>
          Accounts are not active yet. Anything you type on the Login or Register page stays in your
          browser and is not sent to us or saved.
        </p>
      </InfoSection>
      <InfoSection heading="Outside links">
        <p>
          WhatsApp, Telegram, our social pages and the free tools (iLovePDF and iLoveIMG) are other
          companies' services. Once you open them, their own privacy policies apply, including to
          any file you upload there.
        </p>
      </InfoSection>
      <InfoSection heading="Contacting us">
        <p>
          If you email us, we use your address and message only to reply. See the{" "}
          <a href="/contact">Contact Us</a> page.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
