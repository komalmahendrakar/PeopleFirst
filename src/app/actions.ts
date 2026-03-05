"use server";

import { aiAssistedInquiryRouting } from "@/ai/flows/ai-assisted-inquiry-routing";
import { reviewBriefAction, ReviewBriefInput } from "@/ai/flows/review-project-brief";

export async function submitInquiry(formData: FormData) {
  const details = `
    Name: ${formData.get("name")}
    Email: ${formData.get("email")}
    Project Type: ${formData.get("projectType")}
    Details: ${formData.get("message")}
  `;

  try {
    const analysis = await aiAssistedInquiryRouting({ inquiryDetails: details });
    return {
      success: true,
      analysis
    };
  } catch (error: any) {
    // Logging specific error codes for infrastructure auditing
    console.error(`AI Routing Error [${error.code || 'UNKNOWN'}]:`, error.message);
    
    // Extracting high-fidelity error details for the anime failure UI
    return {
      success: false,
      error: error.message || "AI Uplink Interrupted",
      code: error.status || error.code || "UPLINK_FAILURE_404"
    };
  }
}
