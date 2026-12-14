import { useEffect, useState } from "react";
import { profile } from "../data";

export type GithubProfileData = {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  created_at: string;
};

export type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
};

const FALLBACK_GH: GithubProfileData = {
  login: profile.githubHandle,
  name: profile.name,
  avatar_url: profile.avatar,
  bio: profile.bio,
  public_repos: 1,
  followers: 0,
  following: 0,
  html_url: profile.github,
  created_at: "2022-12-27T10:00:20Z",
};

const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

function readCache<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { ts: number; data: T };
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // ignore storage quota errors
  }
}

export function useLiveSignals() {
  const [github, setGithub] = useState<GithubProfileData>(FALLBACK_GH);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [ghStatus, setGhStatus] = useState<"loading" | "live" | "cached" | "fallback">("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadGithub() {
      const cachedUser = readCache<GithubProfileData>("lj_gh_user");
      const cachedRepos = readCache<GithubRepo[]>("lj_gh_repos");
      if (cachedUser) {
        setGithub(cachedUser);
        if (cachedRepos) setRepos(cachedRepos);
        setGhStatus("cached");
        return;
      }

      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.githubHandle}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${profile.githubHandle}/repos?sort=updated&per_page=4`,
            { signal: controller.signal }
          ),
        ]);
        if (!uRes.ok) throw new Error("GitHub rate limited");
        const uData = (await uRes.json()) as GithubProfileData;
        const rData = rRes.ok ? ((await rRes.json()) as GithubRepo[]) : [];
        setGithub(uData);
        setRepos(Array.isArray(rData) ? rData : []);
        writeCache("lj_gh_user", uData);
        writeCache("lj_gh_repos", Array.isArray(rData) ? rData : []);
        setGhStatus("live");
      } catch {
        setGhStatus("fallback");
      }
    }

    loadGithub();

    return () => controller.abort();
  }, []);

  return { github, repos, ghStatus };
}
