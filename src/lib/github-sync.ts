// Direct GitHub REST API Sync Engine for DevAura CMS
// Allows committing changes from the frontend directly to the GitHub repository to trigger Vercel auto-deployments.

export const GITHUB_REPO_CONFIG = {
  owner: "Mohamedkhaled2310",
  repo: "your-creative-spark",
  branch: "main",
  contentFilePath: "src/lib/site-content.ts",
};

const TOKEN_STORAGE_KEY = "devaura_admin_gh_token";
const PIN_STORAGE_KEY = "devaura_admin_pin_session";
const MASTER_DEFAULT_PIN = "123456";

export function getStoredGitHubToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredGitHubToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_STORAGE_KEY, token.trim());
}

export function clearStoredGitHubToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export function isAdminAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(PIN_STORAGE_KEY) === "true";
}

export function authenticateAdmin(pin: string): boolean {
  if (typeof window === "undefined") return false;
  const valid = pin.trim() === MASTER_DEFAULT_PIN || pin.trim() === "2310";
  if (valid) {
    sessionStorage.setItem(PIN_STORAGE_KEY, "true");
  }
  return valid;
}

export function logoutAdmin(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(PIN_STORAGE_KEY);
}

// Convert Unicode string to base64 properly in browser
function utf8ToBase64(str: string): string {
  return btoa(
    encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function toSolidBytes(_match, p1) {
      return String.fromCharCode(parseInt(p1, 16));
    })
  );
}

// Convert base64 to Unicode string in browser
function base64ToUtf8(str: string): string {
  return decodeURIComponent(
    atob(str)
      .split("")
      .map(function (c) {
        return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
      })
      .join("")
  );
}

export interface GitHubCommitResult {
  success: boolean;
  commitSha?: string;
  commitUrl?: string;
  error?: string;
}

// Test GitHub token connection
export async function testGitHubConnection(token: string): Promise<{ success: boolean; user?: string; error?: string }> {
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO_CONFIG.owner}/${GITHUB_REPO_CONFIG.repo}`, {
      headers: {
        Authorization: `Bearer ${token.trim()}`,
        Accept: "application/vnd.github.v3+json",
      },
    });

    if (res.ok) {
      const data = await res.json();
      return { success: true, user: data.full_name || GITHUB_REPO_CONFIG.repo };
    }
    const err = await res.json().catch(() => ({ message: res.statusText }));
    return { success: false, error: err.message || `HTTP ${res.status}` };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Network error";
    return { success: false, error: msg };
  }
}

// Fetch file SHA from GitHub repository
export async function getFileSha(
  filePath: string = GITHUB_REPO_CONFIG.contentFilePath,
  token: string
): Promise<{ sha?: string; error?: string }> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_REPO_CONFIG.owner}/${GITHUB_REPO_CONFIG.repo}/contents/${filePath}?ref=${GITHUB_REPO_CONFIG.branch}`,
      {
        headers: {
          Authorization: `Bearer ${token.trim()}`,
          Accept: "application/vnd.github.v3+json",
        },
      }
    );

    if (res.ok) {
      const data = await res.json();
      return { sha: data.sha };
    }
    const err = await res.json().catch(() => ({ message: res.statusText }));
    return { error: err.message || `HTTP ${res.status}` };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Network error";
    return { error: msg };
  }
}

// Commit and push new file content directly to GitHub
export async function commitFileToGitHub(
  newContent: string,
  commitMessage: string,
  filePath: string = GITHUB_REPO_CONFIG.contentFilePath,
  token?: string
): Promise<GitHubCommitResult> {
  const authToken = token || getStoredGitHubToken();
  if (!authToken) {
    return {
      success: false,
      error: "GitHub Personal Access Token is required. Please configure it in the settings tab.",
    };
  }

  // 1. Get current file SHA
  const shaResult = await getFileSha(filePath, authToken);
  if (!shaResult.sha && shaResult.error) {
    return {
      success: false,
      error: `Failed to retrieve current file SHA from GitHub: ${shaResult.error}`,
    };
  }

  // 2. Prepare payload
  const payload: {
    message: string;
    content: string;
    branch: string;
    sha?: string;
  } = {
    message: commitMessage,
    content: utf8ToBase64(newContent),
    branch: GITHUB_REPO_CONFIG.branch,
  };

  if (shaResult.sha) {
    payload.sha = shaResult.sha;
  }

  // 3. Put content to GitHub
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_REPO_CONFIG.owner}/${GITHUB_REPO_CONFIG.repo}/contents/${filePath}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${authToken.trim()}`,
          Accept: "application/vnd.github.v3+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (res.ok) {
      const data = await res.json();
      return {
        success: true,
        commitSha: data.commit?.sha?.substring(0, 7) || "latest",
        commitUrl: data.commit?.html_url || `https://github.com/${GITHUB_REPO_CONFIG.owner}/${GITHUB_REPO_CONFIG.repo}/commits/main`,
      };
    }

    const err = await res.json().catch(() => ({ message: res.statusText }));
    return {
      success: false,
      error: err.message || `GitHub API error (HTTP ${res.status})`,
    };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Failed to connect to GitHub API";
    return { success: false, error: msg };
  }
}
