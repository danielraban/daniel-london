import { ActionLink } from "./action-link";
import { profile } from "@/lib/content/profile";

export function DownloadCv() {
  return (
    <>
      <ActionLink href={profile.cvPath} external>
        View CV
      </ActionLink>
      <ActionLink href={profile.cvPath} download>
        Download CV
      </ActionLink>
    </>
  );
}
