import { thoughts } from "../../lib/data";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(thoughts);
}

export async function POST(req: Request) {
  const body = await req.json();
  thoughts.push(body);
  return NextResponse.json({ success: true });
}
