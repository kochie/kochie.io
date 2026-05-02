/** Lightweight GitHub last-commit fetcher. No auth — public repos only. */

export type LatestCommit = {
  repo: string;          // "owner/name"
  branch: string;
  sha: string;           // 7-char short
  message: string;       // first line only
  url: string;           // commit URL
  authoredAt: Date;
};

const GH_USER = "kochie";

type RawRepo = { name: string; full_name: string; default_branch: string; pushed_at: string; private: boolean; fork: boolean };
type RawCommit = { sha: string; html_url: string; commit: { message: string; author: { date: string } } };

/** Fetch the most recent push across the user's public, non-fork repos. */
export async function fetchLatestCommit(): Promise<LatestCommit | null> {
  try {
    const reposRes = await fetch(
      `https://api.github.com/users/${GH_USER}/repos?type=owner&sort=pushed&per_page=10`,
      { next: { revalidate: 900 }, headers: { Accept: "application/vnd.github+json" } },
    );
    if (!reposRes.ok) return null;
    const repos: RawRepo[] = await reposRes.json();
    const top = repos.find((r) => !r.fork && !r.private);
    if (!top) return null;

    const commitsRes = await fetch(
      `https://api.github.com/repos/${top.full_name}/commits/${top.default_branch}`,
      { next: { revalidate: 900 }, headers: { Accept: "application/vnd.github+json" } },
    );
    if (!commitsRes.ok) return null;
    const commit: RawCommit = await commitsRes.json();
    return {
      repo: top.full_name,
      branch: top.default_branch,
      sha: commit.sha.slice(0, 7),
      message: commit.commit.message.split("\n")[0],
      url: commit.html_url,
      authoredAt: new Date(commit.commit.author.date),
    };
  } catch {
    return null;
  }
}
