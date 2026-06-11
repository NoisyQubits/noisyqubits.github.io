import Eyebrow from "@/components/Eyebrow";
import PeopleGrid, { type Member } from "@/components/PeopleGrid";
import Reveal from "@/components/Reveal";
import TickRule from "@/components/TickRule";

// Org membership is private, so the public_members API returns nothing.
// List the members explicitly; we fetch each PUBLIC profile at build.
const MEMBER_HANDLES: string[] = [
  "slantie",
  "HarshDodiya1",
  "ridh21",
  "banshari1101",
  "HEMANT-PANDE",
  "jaineep2426",
  "rohan-thakar",
];

interface Repo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
}

function apiHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "noisyqubits-site",
  };
  // raises the build-time rate limit in CI; never shipped to the client
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function getRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(
      "https://api.github.com/orgs/NoisyQubits/repos?sort=pushed&per_page=10",
      { headers: apiHeaders() },
    );
    if (!res.ok) return [];
    const repos: (Repo & { fork: boolean; archived: boolean })[] =
      await res.json();
    return repos.filter((r) => !r.fork && !r.archived).slice(0, 5);
  } catch {
    return [];
  }
}

function logDate(iso: string): string {
  return new Date(iso)
    .toLocaleDateString("en-US", { month: "short", day: "2-digit" })
    .toUpperCase();
}

async function getMembers(): Promise<Member[]> {
  const headers = apiHeaders();

  return Promise.all(
    MEMBER_HANDLES.map(async (login): Promise<Member> => {
      // if the API is unavailable (rate limit, network), fall back to the
      // handle itself - github.com/{login}.png serves avatars without the API
      const fallback: Member = {
        login,
        name: login,
        avatar_url: `https://github.com/${login}.png?size=144`,
        html_url: `https://github.com/${login}`,
      };
      try {
        const res = await fetch(`https://api.github.com/users/${login}`, {
          headers,
        });
        if (!res.ok) return fallback;
        const u = await res.json();
        return {
          login: u.login,
          name: u.name || u.login,
          avatar_url: u.avatar_url,
          html_url: u.html_url,
        };
      } catch {
        return fallback;
      }
    }),
  );
}

export default async function People() {
  const [members, repos] = await Promise.all([getMembers(), getRepos()]);

  return (
    <section id="collective" className="shell py-28 lg:py-40">
      <Reveal>
        <div className="flex items-baseline justify-between pb-4">
          <Eyebrow>The collective</Eyebrow>
          <span className="text-ink-faint font-mono text-[10px] tracking-[0.2em]">
            FIG. 03 — PROOF OF LIFE
          </span>
        </div>
        <TickRule />

        <p className="text-ink-soft mt-10 max-w-2xl font-serif text-2xl leading-snug lg:text-3xl">
          A small group of curious builders - students learning in the open,
          one experiment at a time.
        </p>
      </Reveal>

      {members.length > 0 ? (
        <PeopleGrid members={members} />
      ) : (
        <p className="text-ink-muted mt-12 max-w-xl font-sans">
          The collective is just forming. Public members will appear here as the
          org grows -{" "}
          <a
            href="https://github.com/NoisyQubits"
            target="_blank"
            rel="noopener noreferrer"
            className="link-ink text-ink"
          >
            come be one of the first
          </a>
          .
        </p>
      )}

      {/* lab log: real activity pulled from the org at build time */}
      <Reveal className="mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
          <span className="text-ink-faint font-mono text-[10px] tracking-[0.2em]">
            LAB LOG — RECENT ACTIVITY
          </span>
          <span className="text-ink-faint font-mono text-[10px] tracking-[0.2em]">
            NOW: STANDING UP THE COLLECTIVE · FIRST EXPERIMENTS LANDING
          </span>
        </div>
        <TickRule />

        {repos.length > 0 ? (
          <ul className="mt-2">
            {repos.map((r) => (
              <li key={r.name} className="border-rule group border-b">
                <a
                  href={r.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-4 transition-all duration-300 group-hover:px-2 sm:grid-cols-[minmax(10rem,16rem)_1fr_auto_auto]"
                >
                  <span className="text-ink group-hover:text-cobalt font-mono text-sm transition-colors">
                    {r.name}
                  </span>
                  <span className="text-ink-muted col-span-2 hidden truncate font-sans text-sm sm:col-span-1 sm:block">
                    {r.description ?? "—"}
                  </span>
                  <span className="text-ink-faint hidden font-mono text-xs sm:block">
                    {r.language ?? ""}
                  </span>
                  <span className="text-ink-faint font-mono text-xs tabular-nums">
                    {logDate(r.pushed_at)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-muted mt-6 font-mono text-sm">
            — no public experiments yet · the lab is warming up —
          </p>
        )}
      </Reveal>
    </section>
  );
}
