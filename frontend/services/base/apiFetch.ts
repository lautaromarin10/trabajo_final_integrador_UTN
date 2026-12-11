interface ApiFetchOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
  queryParams?: Record<string, string>;
  signal?: AbortSignal;
}

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

const getErrorMessage = (data: unknown, status: number): string => {
  if (typeof data === "object" && data !== null && "detail" in data) {
    if (typeof data.detail === "string") {
      return data.detail;
    }

    if (Array.isArray(data.detail)) {
      const messages = data.detail.flatMap((issue) =>
        typeof issue === "object" &&
        issue !== null &&
        "msg" in issue &&
        typeof issue.msg === "string"
          ? [issue.msg]
          : [],
      );

      if (messages.length) return messages.join(". ");
    }
  }

  return `Ocurrió un error: ${status}`;
};

export const apiFetch = async <T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> => {
  const { body, headers, queryParams, ...rest } = options;

  const query = queryParams
    ? `?${new URLSearchParams(queryParams).toString()}`
    : "";

  const response = await fetch(`${BASE_URL}${path}${query}`, {
    ...rest,
    credentials: "include",
    headers: {
      ...(body !== undefined && { "Content-Type": "application/json" }),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: options.signal,
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(getErrorMessage(data, response.status));
  }

  return data as T;
};
