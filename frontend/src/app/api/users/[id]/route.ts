import { NextRequest } from "next/server";

export async function PUT(request: NextRequest) {
  try {
    const id = request.url.split("/").pop();

    if (!id) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    const body = await request.json();
    console.log(id, body);

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_HOST}/api/users/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      },
    );

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.error("Backend error:", errorData);
      throw new Error(`Failed to update user. Status: ${res.status}`);
    }

    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error("Full error:", error);
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    );
  }
}
