"use server";

import { aiAssistedInquiryRouting } from "@/ai/flows/ai-assisted-inquiry-routing";
import { reviewProjectBrief, ReviewBriefInput } from "@/ai/flows/review-project-brief";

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
    return {
      success: false,
      error: `Inquiry processing failed: ${error.message || "Unknown error"}`
    };
  }
}

export async function reviewBriefAction(input: ReviewBriefInput) {
  try {
    const review = await reviewProjectBrief(input);
    return {
      success: true,
      review
    };
  } catch (error: any) {
    // High-fidelity error logging for debugging API issues (403, 429, etc.)
    console.error(`AI Review Error [${error.code || 'UNKNOWN'}]:`, error.message);
    
    // Provide a more descriptive error to the frontend if available
    let userMessage = "Could not review your brief at this time.";
    if (error.message?.includes("API key")) userMessage = "AI Authentication Error: Check API Key.";
    if (error.code === 429) userMessage = "AI Rate limit exceeded. Please wait a moment.";

    return {
      success: false,
      error: userMessage
    };
  }
}
