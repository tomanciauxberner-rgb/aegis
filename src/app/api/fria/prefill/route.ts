import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { childrenEdtechSystems } from "@/db/schema/children";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const edtechId = request.nextUrl.searchParams.get("edtechId");
  if (!edtechId)
    return NextResponse.json({ error: "edtechId required" }, { status: 400 });

  try {
    const rows = await db
      .select()
      .from(childrenEdtechSystems)
      .where(eq(childrenEdtechSystems.id, edtechId))
      .limit(1);

    if (rows.length === 0)
      return NextResponse.json({ error: "System not found" }, { status: 404 });
    const sys = rows[0];

    // An archive label supplies a reference only. The reviewer establishes the deployment facts.
    const draftState = {
      step: 1,
      systemId: "",
      context: {
        deploymentDescription: "",
        operationalFrequency: "",
        duration: "",
        humanOversightMeasures: "",
      },
      affectedGroups: [],
      risks: [],
      mitigations: [],
      dpiaReference: "",
      dpiaOverlapNotes: "",
      selectedCases: [],
      childAssessment: {
        ageBands: [],
        frameworks: [],
        vulnerabilities: [],
        bestInterestsNotes: "",
        ageAssuranceMethod: "",
      },
    };
    return NextResponse.json({
      title: "Archive reference · " + sys.systemName,
      sourceRef: sys.id,
      draftState,
      meta: {
        system_name: sys.systemName,
        country: sys.countryCode,
        source: sys.sourceUrl,
        risk_tier: null,
        consent_age: null,
        fria_required: null,
        article27Review:
          "Check the actual use and deployer against Article 27(1).",
      },
    });
  } catch (e) {
    console.error("[fria/prefill]", e);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
