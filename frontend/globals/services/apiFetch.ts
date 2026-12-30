interface ApiFetchOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
  queryParams?: Record<string, string>;
  signal?: AbortSignal;
}

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
const AUTH_PATHS_WITHOUT_REFRESH = new Set([
  "/auth/login",
  "/auth/refresh",
  "/auth/register",
  "/auth/logout",
]);

let refreshPromise: Promise<boolean> | null = null;

export class ApiError extends Error {
  status: number;
  detail: unknown;

  constructor(message: string, status: number, detail: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.detail = detail;
  }
}

const getErrorDetail = (data: unknown): unknown => {
  if (typeof data === "object" && data !== null && "detail" in data) {
    return data.detail;
  }
  return data;
};

const getErrorMessage = (data: unknown, status: number): string => {
  const detail = getErrorDetail(data);

  if (typeof detail === "string") {
    return detail;
  }

  if (
    typeof detail === "object" &&
    detail !== null &&
    "message" in detail &&
    typeof detail.message === "string"
  ) {
    return detail.message;
  }

  if (Array.isArray(detail)) {
    const messages = detail.flatMap((issue) =>
      typeof issue === "object" &&
      issue !== null &&
      "msg" in issue &&
      typeof issue.msg === "string"
        ? [issue.msg]
        : [],
    );

    if (messages.length) return messages.join(". ");
  }

  return `Ocurrió un error: ${status}`;
};

const redirectToSignIn = () => {
  if (typeof window === "undefined") return;
  if (window.location.pathname.startsWith("/auth/")) return;
  window.location.replace("/auth/signin");
};

const refreshSession = async (): Promise<boolean> => {
  if (!refreshPromise) {
    refreshPromise = fetch(`${BASE_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    })
      .then((response) => response.ok)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

export const apiFetch = async <T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> => {
  const { body, headers, queryParams, ...rest } = options;

  const query = queryParams
    ? `?${new URLSearchParams(queryParams).toString()}`
    : "";

  const send = () =>
    fetch(`${BASE_URL}${path}${query}`, {
      ...rest,
      credentials: "include",
      headers: {
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: options.signal,
    });

  let response = await send();

  if (response.status === 401 && !AUTH_PATHS_WITHOUT_REFRESH.has(path)) {
    if (await refreshSession()) {
      response = await send();
    }
    if (response.status === 401) {
      redirectToSignIn();
    }
  }

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new ApiError(
      getErrorMessage(data, response.status),
      response.status,
      getErrorDetail(data),
    );
  }

  return data as T;
};
