import { NextResponse } from "next/server";
import { query } from "@/lib/mysql";

export const dynamic = "force-dynamic";

// Pinged by .github/workflows/keep-alive.yml so the free database never goes idle.
// Reads a real table on purpose and returns no data.
export async function GET() {
    try {
        await query("SELECT id FROM users LIMIT 1");
        return NextResponse.json({ status: "ok" });
    } catch {
        return NextResponse.json({ status: "error" }, { status: 503 });
    }
}
