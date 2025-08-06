import { type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  console.log(process.env.NEXT_PUBLIC_API_HOST)
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_HOST}/api/users?${searchParams.toString()}`,
  );
  const data = await res.json();
  return Response.json({ data });
}
