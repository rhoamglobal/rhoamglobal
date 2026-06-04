import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabase-admin";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  const propertyId = searchParams.get("propertyId");

  if (!userId || !propertyId) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const { data } = await supabase
    .from("saved_properties")
    .select("*")
    .eq("user_id", userId)
    .eq("property_id", propertyId)
    .maybeSingle();

  return NextResponse.json({ saved: !!data });
}
