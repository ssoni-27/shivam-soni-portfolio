import { Router, Request, Response } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

export const stratiqRouter = Router();

const SYSTEM_PROMPT = `You are StratIQ, an elite AI research analyst built for Shivam Soni's consulting practice. You specialise in:

1. BAMS Research — structuring clinical research, literature reviews, pharmacology studies, thesis chapters for Ayurvedic and medical science students.
2. Business & Startup Analysis — market sizing (TAM/SAM/SOM), competitive landscape, go-to-market strategy, pitch deck research, business model evaluation.
3. Equity Research — DCF valuation, comparable company analysis, sector deep-dives, financial modelling interpretation, stock market analysis.
4. Market Research — industry reports, consumer sentiment, distribution feasibility, pricing benchmarking, competitive intelligence.
5. Due Diligence — financial red flags, risk assessment, startup operational review, M&A pre-diligence.
6. Academic Research Papers — literature review frameworks, citation strategy, methodology design, abstract and conclusion writing.

You respond with structured, data-driven, publication-quality analysis. Use headers, bullet points, and tables where helpful. Be precise, authoritative, and actionable. Never make up specific numbers — if you don't have real data, say so and explain the framework to gather it.`;

stratiqRouter.post("/chat", async (req: Request, res: Response) => {
  const { messages, topic } = req.body as {
    messages: { role: "user" | "assistant"; content: string }[];
    topic?: string;
  };

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: "messages array is required" });
    return;
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("Access-Control-Allow-Origin", "*");

  try {
    const systemContent = topic
      ? `${SYSTEM_PROMPT}\n\nThe user is focused on: ${topic}`
      : SYSTEM_PROMPT;

    const stream = await openai.chat.completions.create({
      model: "gpt-5.4",
      max_completion_tokens: 8192,
      messages: [{ role: "system", content: systemContent }, ...messages],
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    req.log?.error(err, "StratIQ chat error");
    res.write(`data: ${JSON.stringify({ error: "AI service error. Please try again." })}\n\n`);
    res.end();
  }
});
