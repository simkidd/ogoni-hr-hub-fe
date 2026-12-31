"use client";
import Link from "next/link";
import { useState } from "react";
import { textLink } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import { useProfile } from "@/hooks/queries/use-profile";
import type { MyProfile } from "@/interfaces/profile.interface";
import { ContactDetails } from "./contact-details";
import { CvPaper } from "./cv-paper";
import { CvProgress } from "./cv-parts";
import { EditWorkForm } from "./edit-work-form";
import { MyDocuments } from "./my-documents";
import { Box, PageHead, Panel } from "./parts";
import { PersonNotice } from "./verification-notice";
import { isListed, ShareButton } from "./work-card";

/** The browser names the PDF after the page title. */
function printCv({ fullName }: MyProfile) {
  const { title } = document;
  window.addEventListener("afterprint", () => (document.title = title), {
    once: true,
  });
  document.title = `${fullName} CV`;
  window.print();
}

export function MyCv() {
  const profile = useProfile();
  const [editing, setEditing] = useState(false);
  const close = () => setEditing(false);
  return (
    <>
      <div className="print:hidden">
        <PageHead
          title="My CV"
          intro="Employers see these details when you apply for a job."
        >
          <div className="flex flex-wrap gap-2.5">
            <Button
              type="button"
              variant="outline"
              disabled={!profile.data}
              onClick={() => setEditing(true)}
            >
              Edit CV
            </Button>
            <Button
              type="button"
              disabled={!profile.data?.work}
              onClick={() => profile.data && printCv(profile.data)}
            >
              Print or save as PDF
            </Button>
          </div>
        </PageHead>
      </div>
      <QueryState queries={[profile]}>
        {() => <Content profile={profile.data!} />}
      </QueryState>
      <FormModal
        open={editing}
        onClose={close}
        title="Edit CV"
        text="Your skills decide which jobs we show you."
      >
        {profile.data && (
          <EditWorkForm
            profile={profile.data}
            kind="office"
            savedText="CV saved."
            onClose={close}
          />
        )}
      </FormModal>
    </>
  );
}

const Content = ({ profile }: { profile: MyProfile }) => (
  <>
    <div className="empty:hidden print:hidden">
      <PersonNotice profile={profile} />
    </div>
    <div className="grid items-start gap-4.5 xl:grid-cols-[minmax(0,1fr)_330px]">
      <CvPaper profile={profile} />
      <div className="grid gap-4.5 print:hidden">
        <Box title="What is filled in">
          <CvProgress profile={profile} />
        </Box>
        <PublicPage profile={profile} />
        <MyDocuments />
      </div>
    </div>
    <div className="print:hidden">
      <Panel title="Your contact details">
        <ContactDetails profile={profile} withCommunity />
      </Panel>
    </div>
  </>
);

function PublicPage({ profile }: { profile: MyProfile }) {
  return (
    <Box title="Public page">
      {isListed(profile) ? (
        <>
          <p className="text-[15px]">
            Anyone can see your work details here, with only your first name and
            an initial.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ShareButton
              profile={profile}
              label="Share page"
              sendTo="an employer"
              variant="outline"
            />
            <Link
              href={`/talent/${profile.id}`}
              className={`${textLink} text-[15px]`}
            >
              See your page
            </Link>
          </div>
        </>
      ) : (
        <p className="text-[15px] text-muted">
          You are not in the public directory.
          {profile.work &&
            !profile.work.isPublic &&
            " Edit your CV and choose to show your profile."}
        </p>
      )}
    </Box>
  );
}
