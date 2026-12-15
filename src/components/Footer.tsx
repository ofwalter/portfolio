import { profile, site } from "@/content";
import { Clock } from "./Clock";

export function Footer() {
  return (
    <footer className="shell pb-[env(safe-area-inset-bottom)]">
      <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-border py-6 font-mono text-[13px] text-muted">
        <p>{site.footer}</p>
        <p>
          {profile.location}
          <Clock timeZone={profile.timeZone} />
        </p>
      </div>
    </footer>
  );
}
