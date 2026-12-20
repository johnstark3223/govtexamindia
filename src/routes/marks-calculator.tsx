import { createFileRoute } from "@tanstack/react-router";
import { MarksCalculator } from "@/components/marks-calculator";
import { SiteFooter } from "@/components/site-footer";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/marks-calculator")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "/marks-calculator",
      "Marks Calculator | GovtIndiaExam",
      "Choose a central or state exam, enter your answers and estimate your marks with a clear score review.",
    ),
  component: MarksCalculatorPage,
});

function MarksCalculatorPage() {
  return (
    <>
      <MarksCalculator />
      <SiteFooter />
    </>
  );
}
