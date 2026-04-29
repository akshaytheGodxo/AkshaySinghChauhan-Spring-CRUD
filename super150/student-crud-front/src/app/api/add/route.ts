export async function POST(request: Request) {
  const { name, email, course } = await request.json();

  try {
    const response = await fetch("http://localhost:8080/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, course }),
    });

    if (!response.ok) {
      const text = await response;
      console.log("Backend error:", response);
      throw new Error("Failed to create student");
    }

    return new Response("Student created successfully", { status: 201 });
  } catch (error) {
    console.log("Error in API route:", error);
    return new Response(error.message, { status: 500 });
  }
}
