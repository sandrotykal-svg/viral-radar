
import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";

export async function POST(request) {
  try {
    const body = await request.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        output: `Demo Output

1. Hook
Most creators do not struggle because of effort. They struggle because they do not have a repeatable content system.

2. Emotional Trigger
${body.audience || "Your target audience"} feels seen because the problem is named directly.

3. Story Arc
- Start with the core pain point
- Break the common mistake
- Deliver 3 clear points
- Close with a direct CTA

4. Shot List
- Talking head opener
- Text overlay in second 1
- Three fast value cuts
- Clear CTA ending

5. Caption
Built for ${body.audience || "your audience"} with the goal of ${body.goal || "growth"}.

6. CTA
${body.cta || "Follow for more"}

7. Repurpose Angle
Turn the same topic into a carousel, a story poll and a second short clip with a different example.`
      });
    }

    const prompt = `
You are a premium short-form content strategist.
Create a high-quality output in English for the following inputs:

Niche: ${body.niche}
Audience: ${body.audience}
Tone: ${body.tone}
Goal: ${body.goal}
Offer: ${body.offer}
CTA: ${body.cta}

Return this exact structure:
1. Hook
2. Emotional Trigger
3. Story Arc
4. Shot List
5. Caption
6. CTA
7. Repurpose Angle

Write clearly, specifically and without filler.
`;

    const completion = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: prompt
    });

    return NextResponse.json({
      output: completion.output_text || "No output received."
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Generate route error." },
      { status: 500 }
    );
  }
}
