import {
  Mail,
  GraduationCap,
  ExternalLink,
} from "lucide-react";

export default function MemberCard({ member }) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="aspect-square overflow-hidden bg-slate-100">
        <img
          src={member.image}
          alt={member.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900">
          {member.name}
        </h3>

        <p className="mt-2 text-blue-600 font-medium">
          {member.designation}
        </p>

        {member.research?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {member.research.map((item) => (
              <span
                key={item}
                className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 flex gap-3">
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="rounded-full bg-slate-100 p-2 hover:bg-blue-100"
            >
              <Mail size={18} />
            </a>
          )}

          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-slate-100 p-2 hover:bg-blue-100"
            >
              <Linkedin size={18} />
            </a>
          )}

          {member.scholar && (
            <a
              href={member.scholar}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-slate-100 p-2 hover:bg-blue-100"
            >
              <GraduationCap size={18} />
            </a>
          )}

          {member.website && (
            <a
              href={member.website}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-slate-100 p-2 hover:bg-blue-100"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}