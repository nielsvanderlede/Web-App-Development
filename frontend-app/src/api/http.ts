export const baseUrl = import.meta.env.VITE_API_URL;

if (!baseUrl) {
  throw new Error(
    "VITE_API_URL is missing. Create ClientApp/.env and restart the dev server.",
  );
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

export async function errorFromResponse(response: Response): Promise<ApiError> {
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
