import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="shell section-space">
      <h1 className="title-page">This page does not exist</h1>
      <p className="mb-8 mt-5 text-ink-2">The address may be wrong, or the case study has not been published.</p>
      <ButtonLink href="/projects/pirate-match">See Pirate Match!</ButtonLink>
    </div>
  );
}
