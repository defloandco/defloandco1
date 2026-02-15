const backendApiBase = process.env.BACKEND_API_BASE_URL?.replace(/\/$/, "");

export async function POST(request: Request): Promise<Response> {
  if (!backendApiBase) {
    return Response.json({ errors: { form: "Backend API URL is not configured." } }, { status: 500 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ errors: { form: "Invalid JSON payload." } }, { status: 400 });
  }

  try {
    const response = await fetch(`${backendApiBase}/api/contact/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const body = (await response.json().catch(() => null)) as object | null;
    if (!body) {
      return Response.json(
        { errors: { form: "Unexpected response from the contact service." } },
        { status: response.status || 502 },
      );
    }

    return Response.json(body, { status: response.status });
  } catch {
    return Response.json({ errors: { form: "Could not reach contact service." } }, { status: 502 });
  }
}
