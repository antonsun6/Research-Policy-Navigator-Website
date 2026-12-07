import FinalPresentationVideo from "@/components/FinalPresentationVideo";
import PageHeader from "@/components/PageHeader";
import PresentationList from "@/components/PresentationList";
import SectionHeading from "@/components/SectionHeading";

export default function PresentationsPage() {
  return (
    <div className="flex flex-col gap-12">
      <PageHeader eyebrow="Presentations" title="Presentations and demos">
        Our final presentation video and slides, plus the materials from our midterm presentation,
        midterm demo, tech talk and client demos.
      </PageHeader>

      <section className="flex flex-col gap-6">
        <SectionHeading>Final Presentation</SectionHeading>
        <FinalPresentationVideo />
      </section>

      <section className="flex flex-col gap-6">
        <SectionHeading>All Presentations</SectionHeading>
        <PresentationList />
      </section>
    </div>
  );
}
