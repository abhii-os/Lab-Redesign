import { useEffect } from "react";
import { teamMembers } from "../data/team";

import TeamHero from "../components/team/TeamHero";
import TeamPhoto from "../components/team/TeamPhoto";
import TeamVision from "../components/team/TeamVision";
import TeamSection from "../components/team/TeamSection";

export default function Team() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-slate-50 min-h-screen">
      <TeamHero />

      <TeamPhoto />

      <TeamVision />

      <div className="mx-auto max-w-7xl px-6 py-20">
        <TeamSection
          title="Faculty"
          members={teamMembers.filter(
            (member) => member.category === "Faculty"
          )}
        />

        <TeamSection
          title="PhD Students"
          members={teamMembers.filter(
            (member) => member.category === "PhD Students"
          )}
        />

        <TeamSection
          title="Students"
          members={teamMembers.filter(
            (member) => member.category === "Students"
          )}
        />

        <TeamSection
          title="Alumni"
          members={teamMembers.filter(
            (member) => member.category === "Alumni"
          )}
        />
      </div>
    </main>
  );
}