import { profile } from "@/app/data/profile";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-5 pb-10 sm:px-8">
      <hr className="ink-rule" />
      <div className="flex flex-col gap-4 pt-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Set in Host Grotesk and Stack Sans Text.
        </p>
        <ul className="flex gap-6">
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
              Résumé
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
