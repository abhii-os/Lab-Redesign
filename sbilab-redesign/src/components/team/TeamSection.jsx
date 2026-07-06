import MemberCard from "./MemberCard";

export default function TeamSection({ title, members }) {
  return (
    <section className="mb-20">
      <div className="mb-10 flex items-center gap-4">
        <div className="h-10 w-2 rounded-full bg-blue-600"></div>

        <h2 className="text-3xl font-bold text-slate-900">
          {title}
        </h2>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {members.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
          />
        ))}
      </div>
    </section>
  );
}