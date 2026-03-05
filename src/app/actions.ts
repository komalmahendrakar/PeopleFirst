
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
  } catch (error) {
    console.error("AI Routing Error:", error);
    return {
      success: false,
      error: "Could not process inquiry at this time."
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
  } catch (error) {
    console.error("AI Review Error:", error);
    return {
      success: false,
      error: "Could not review your brief at this time."
    };
  }
}
