import { site } from "@/lib/site";
import { CopyEmail } from "./copy-email";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, DocumentIcon } from "./icons";
import { LiveDot } from "./ui";

const linkClass =
  "inline-flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-surface px-5 py-3 text-sm font-medium text-ink shadow-sm transition-all hover:scale-105 hover:bg-surface-2";

export function ContactCard() {
  return (
    <div
      className="mx-auto w-full max-w-xl rounded-2xl border border-ink/10 bg-surface p-6 text-center shadow-lg sm:p-8"
      data-reveal="block"
    >
      <p className="mono-label text-cobalt">Email</p>
      <p className="mt-2 break-all text-lg font-semibold text-ink sm:text-xl">
        {site.email}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <CopyEmail email={site.email} label="Copy Email" />
        <a
          href={site.linkedin}
          target="_blank"
          rel="noreferrer noopener"
          className={linkClass}
        >
          <LinkedInIcon className="h-4 w-4" /> LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer noopener"
          className={linkClass}
        >
          <GitHubIcon className="h-4 w-4" /> GitHub
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <a
          href={site.resume}
          target="_blank"
          rel="noreferrer noopener"
          className={linkClass}
        >
          <DocumentIcon className="h-4 w-4" /> Resume PDF
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-muted">
        <LiveDot className="text-cobalt" /> {site.availability} ·{" "}
        {site.location}
      </p>
    </div>
  );
}
