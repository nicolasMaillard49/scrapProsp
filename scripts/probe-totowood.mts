// Temporary preview-only probe. No database access, real lead, or notification.
import { ingestEvent, dataManagerConfigured } from "../app/lib/googleAds/dataManager";

const key = "jarvis/totowood-validate-only";
if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_GIT_COMMIT_REF === key) {
  if (!dataManagerConfigured()) {
    console.log("[Totowood dry-run] credentials not configured for Preview");
  } else {
    const result = await ingestEvent({
      operatingAccountId: "3702463294",
      conversionAction: "7741078079",
      at: new Date(),
      offsetMinutes: 0,
      transactionId: "totowood-validate-only-no-write",
      gclid: "SONDE-VALIDATE-ONLY",
      valueEuros: 10,
      validateOnly: true,
    });
    const diagnostic = result.error || "";
    const safe = /^(OAuth Google HTTP|Import Data Manager|le jeton ne porte pas le scope)/.test(diagnostic)
      ? diagnostic
      : "failure without a safe structured code";
    console.log("[Totowood dry-run]", result.ok ? "request accepted in validate-only mode" : safe);
  }
}
