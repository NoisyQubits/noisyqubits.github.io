import Eyebrow from "@/components/Eyebrow";

interface Member {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
}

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

async function getMembers(): Promise<Member[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "noisyqubits-site",
  };
  // raises the build-time rate limit in CI; never shipped to the client
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const results = await Promise.all(
    MEMBER_HANDLES.map(async (login): Promise<Member | null> => {
      try {
        const res = await fetch(`https://api.github.com/users/${login}`, {
          headers,
        });
        if (!res.ok) return null;
        const u = await res.json();
        return {
          login: u.login,
          name: u.name || u.login,
          avatar_url: u.avatar_url,
          html_url: u.html_url,
        };
      } catch {
        return null;
      }
    }),
  );

  return results.filter((m): m is Member => m !== null);
}

export default async function People() {
  const members = await getMembers();

  return (
    <section id="collective" className="shell py-28 lg:py-40">
      <div className="border-rule flex items-baseline justify-between border-b pb-6">
        <Eyebrow>The collective</Eyebrow>
        <span className="text-ink-faint font-serif text-sm italic">03</span>
      </div>

      <p className="text-ink-soft mt-10 max-w-2xl font-serif text-2xl leading-snug lg:text-3xl">
        A small group of curious builders - students learning in the open, one
        experiment at a time.
      </p>

      {members.length > 0 ? (
        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:flex md:flex-wrap md:gap-x-10 md:gap-y-10">
          {members.map((m) => (
            <li key={m.login}>
              <a
                href={m.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 text-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.avatar_url}
                  alt={m.name}
                  width={72}
                  height={72}
                  loading="lazy"
                  className="border-rule group-hover:border-cobalt/50 h-[72px] w-[72px] rounded-full border grayscale transition-all duration-300 group-hover:grayscale-0"
                />
                <span className="flex flex-col leading-tight">
                  <span className="text-ink font-sans text-sm font-medium">
                    {m.name}
                  </span>
                  <span className="text-ink-faint group-hover:text-cobalt font-mono text-xs transition-colors">
                    @{m.login}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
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
    </section>
  );
}
