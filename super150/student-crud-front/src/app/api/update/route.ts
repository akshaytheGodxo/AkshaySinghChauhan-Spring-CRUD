export async function PUT(request: Request) {
  const body = await request.json();

  const res = await fetch(`http://localhost:8080/students/${body.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return new Response("Updated", { status: res.status });
}
