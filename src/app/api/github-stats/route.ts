// Server-side proxy for Codolio GitHub stats — avoids CORS issues from the browser
export const revalidate = 3600; // ISR: revalidate every hour

export async function GET() {
  try {
    const res = await fetch(
      "https://api.codolio.com/github/profile?userKey=ProfessorAuggie",
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      return Response.json(
        { error: "Upstream returned " + res.status },
        { status: 502 }
      );
    }

    const body = await res.json();
    const data = body?.data;

    if (!data) {
      return Response.json({ error: "No data field in response" }, { status: 502 });
    }

    // Return only the fields we need
    return Response.json({
      commitCounts: data.commitCounts ?? 0,
      totalContributions: data.totalContributions ?? 0,
      totalActiveDays: data.totalActiveDays ?? 0,
      stars: data.stars ?? 0,
      pushRequestsCount: data.pushRequestsCount ?? 0,
    });
  } catch {
    return Response.json(
      { error: "Failed to fetch GitHub stats" },
      { status: 500 }
    );
  }
}
