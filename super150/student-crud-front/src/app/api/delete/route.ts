export async function DELETE(request: Request) {
  const { id } = await request.json();

  const res = await fetch(`http://localhost:8080/students/${id}`, {
    method: "DELETE",
  });

  return new Response("Deleted", { status: res.status });
}
