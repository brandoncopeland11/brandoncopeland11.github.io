import { profile } from "../../data/profile.js";

export function ResumeLink({ className = "", iconOnly = false }) {
  return (
    <a
      className={className}
      href={profile.resumeUrl}
      download="Brandon Copeland - Resume.pdf"
      aria-label="Download resume"
    >
      <span className="material-symbols-outlined" aria-hidden="true">
        download
      </span>
      {!iconOnly && <span>Resume</span>}
    </a>
  );
}
