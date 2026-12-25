const GAS_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzseeH7s2aH-M-KKBV1nnVddqG8jJnnDSXctjWq5gjYmNN24cnEqBde9-4-DaN_N8NV0g/exec";


export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data || data.website || !["name", "email", "message"].every(key =>
    typeof data[key] === "string" && data[key].trim() && data[key].length <= 4000
  ) || data.name.length > 100 || data.email.length > 254 || !/^\S+@\S+\.\S+$/.test(data.email)) {
    return new Response(null, { status: 400 });
  }

  try {
    const { name, email, message } = data;
    const response = await fetch(GAS_ENDPOINT, {
      method: "POST",
      body: JSON.stringify({ name, email, message, website: "" }),
      signal: AbortSignal.timeout(12000),
    });
    if (response.ok && (await response.json()).status === "ok") {
      return new Response(null, { status: 204 });
    }
  } catch {
    // A timeout or malformed reply cannot confirm receipt.
  }
  return new Response(null, { status: 502 });
}
