import { education, experience } from "@/content/experience";

function Entry({ title, place, dates, children }: { title: string; place: string; dates: string; children?: React.ReactNode }) {
  return (
    <li className="grid gap-x-10 gap-y-2 border-t border-line py-7 md:grid-cols-[11rem_minmax(0,1fr)]">
      <p className="text-ink-2">{dates}</p>
      <div>
        <h3 className="text-xl font-medium">{title}</h3>
        <p className="text-accent">{place}</p>
        {children}
      </div>
    </li>
  );
}

export function ExperienceTimeline() {
  return (
    <>
      <h2 className="title-section mb-6">Experience</h2>
      <ol>
        {experience.map((job) => (
          <Entry key={job.company + job.dates} title={job.position} place={job.company} dates={job.dates}>
            <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 text-ink-2 marker:text-accent">
              {[...job.contributions, ...job.responsibilities].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Entry>
        ))}
      </ol>
      <h2 className="title-section mb-6 mt-12">Education</h2>
      <ol>
        {education.map((item) => (
          <Entry key={item.school} title={item.program} place={item.school} dates={item.dates}>
            {item.note && <p className="mt-2 text-ink-2">{item.note}</p>}
          </Entry>
        ))}
      </ol>
    </>
  );
}
