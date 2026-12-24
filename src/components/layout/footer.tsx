import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-ink-2">
      <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-2">
        <p>{profile.fullName}</p>
        <p>Built with Next.js. Game source code is private.</p>
      </div>
    </footer>
  );
}
