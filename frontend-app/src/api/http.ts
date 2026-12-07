export const baseUrl = import.meta.env.VITE_API_URL;

if (!baseUrl) {
  throw new Error(
    "VITE_API_URL is missing. Create ClientApp/.env and restart the dev server.",
  );
}

// --- Login token -----------------------------------------------------------
// The JWT from POST /api/users/login. It proves to the API who we are.
const TOKEN_KEY = "token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

// The moment (ms since epoch) the token expires, read from its "exp" claim.
// Only used to log out on time in the UI; the server does the real check.
export function getTokenExpiry(token: string): number | null {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(payload)) as { exp?: number };
    return typeof exp === "number" ? exp * 1000 : null;
  } catch {
    return null; // not a readable JWT
  }
}

// Called when the API answers 401 to a request that did carry a token:
// the token is expired or invalid. AuthProvider registers a handler that logs out.
let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

// The one place where every API call goes through. It sends the token along,
// so no api/*.ts file has to deal with authentication itself.
export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const token = getToken();
  const headers = new Headers(init.headers);
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${baseUrl}${path}`, { ...init, headers });

  if (response.status === 401 && token) {
    unauthorizedHandler?.();
  }
  return response;
}

// An error from the API. fieldErrors maps a form field (camelCase, e.g. "title")
// to its first message, so a form can show it next to the right input.
export class ApiError extends Error {
  status: number;
  fieldErrors: Record<string, string>;

  constructor(
    message: string,
    status: number,
    fieldErrors: Record<string, string> = {},
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

// The message to show for any caught error, with a fallback for things that are not an Error.
export function errorMessage(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback;
}

export async function errorFromResponse(response: Response): Promise<ApiError> {
  // [Authorize(Roles = ...)] answers 403 without a body: logged in, but not allowed.
  if (response.status === 403) {
    return new ApiError("Je hebt geen rechten voor deze actie.", 403);
  }
  try {
    const problem: {
      title?: string;
      errors?: Record<string, string[]>;
    } = await response.json();

    const fieldErrors: Record<string, string> = {};
    for (const [field, messages] of Object.entries(problem.errors ?? {})) {
      // The server uses PascalCase property names ("MaxPlayers"); forms use camelCase.
      const key = field.charAt(0).toLowerCase() + field.slice(1);
      if (messages.length > 0) {
        fieldErrors[key] = messages[0];
      }
    }

    const message =
      Object.values(fieldErrors)[0] ??
      problem.title ??
      `Request failed with status ${response.status}`;
    return new ApiError(message, response.status, fieldErrors);
  } catch {
    // The body was not JSON. The generic message below will do.
  }
  return new ApiError(`Request failed with status ${response.status}`, response.status);
}
