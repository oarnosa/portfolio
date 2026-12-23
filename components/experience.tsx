import { degree, roles } from "@/lib/data";
import type { Role } from "@/lib/types";

// Matches compounds with two or more hyphens, like "point-to-point".
const longCompound = /(\w+(?:-\w+){2,})/;

/** Splitting on a captured group puts every match at an odd index. */
function keepCompoundsTogether(text: string) {
  return text.split(longCompound).map((part, i) =>
    i % 2 ? (
      <span className="together" key={part}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function RoleRow({ role }: { role: Role }) {
  const isContract = role.type === "Contract";

  return (
    <article
      id={role.id}
      className={isContract ? `${role.tier} contract` : role.tier}
      tabIndex={-1}
    >
      <h2>
        <span className="role">
          <span className="job">{role.title}</span>{" "}
          <span className="meta">
            <span className="company">{role.employer}</span>{" "}
            {!isContract && <span className="kind">{role.type}</span>}
          </span>{" "}
          {role.via && <small>{`via ${role.via}`}</small>}
        </span>{" "}
        {isContract ? (
          <span className="key">
            {role.type} <span className="years">{role.years}</span>
          </span>
        ) : (
          <span className="key years">{role.years}</span>
        )}
      </h2>
      <div className="evidence">
        {role.paragraphs.map((paragraph) => (
          <p key={paragraph}>{keepCompoundsTogether(paragraph)}</p>
        ))}
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <section id="career" aria-label="Experience">
      {roles.map((role) => (
        <RoleRow key={role.id} role={role} />
      ))}
      <div className="degree">
        <time>{degree.year}</time> <p>{`${degree.name}, ${degree.school}`}</p>
      </div>
    </section>
  );
}
