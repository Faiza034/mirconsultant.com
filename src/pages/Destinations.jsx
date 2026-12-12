import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import DestinationSlider from "../components/DestinationSlider";
import CtaBanner from "../components/CtaBanner";

const HEADER_IMAGE = "/images/destination.jpeg";

export default function Destinations() {
  return (
    <>
      <Seo
        title="Study Destinations | MIR Education & Immigration Consultants"
        description="Explore the study destinations MIR Education & Immigration Consultants guides students for, with general information to help you start planning."
        path="/destinations"
      />
      <PageHeader
        eyebrow="STUDY ABROAD"
        title="Study Destinations"
        desc="Compare top study countries, universities, admission criteria and post-study work opportunities. Explore each destination to find the one that fits your academic goals and budget."
        image={HEADER_IMAGE}
      />

      <section className="py-12 sm:py-16">
        <div className="container-x">
          <p className="mx-auto mb-10 max-w-2xl text-center text-lg">
            Hover over a destination to see a quick summary, or select it for
            full details.
          </p>
          <DestinationSlider />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}