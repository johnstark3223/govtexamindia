import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, InfoSection } from "@/components/info-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "/disclaimer",
      "Disclaimer | GovtIndiaExam",
      "GovtIndiaExam is not a government website. Always confirm exam dates, fees and eligibility on the official notification before you apply.",
    ),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <InfoPage
      title="Disclaimer"
      intro="Please read this before you rely on anything shown on GovtIndiaExam."
    >
      <InfoSection heading="Not a government website">
        <p>
          GovtIndiaExam is a private information site. It is not run by, or linked to, any
          government department, commission or recruitment board.
        </p>
      </InfoSection>
      <InfoSection heading="Check the official notification">
        <p>
          Dates, vacancies, fees and eligibility can change. Always confirm them on the official
          website or notification of the exam before you apply or pay a fee. We are not responsible
          for any loss caused by an error or a late update here.
        </p>
      </InfoSection>
      <InfoSection heading="Sample listings">
        <p>
          The exams shown on the site right now are sample entries used while the site is being set
          up. Do not treat them as real notifications.
        </p>
      </InfoSection>
      <InfoSection heading="Outside links and tools">
        <p>
          The free tools and social links open other websites. We do not control them and are not
          responsible for their content or how they handle your files.
        </p>
      </InfoSection>
      <InfoSection heading="Maps">
        <p>
          The state and India outlines beside each exam are simple icons, not official maps, and do
          not show exact boundaries. Map outlines:{" "}
          <a href="https://github.com/VictorCazanave/svg-maps" target="_blank" rel="noreferrer">
            svg-maps
          </a>
          , licensed under{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
            CC BY 4.0
          </a>
          .
        </p>
      </InfoSection>
    </InfoPage>
  );
}
