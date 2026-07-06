import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateBid({ project, amount, timeline }) {
  const fallbackAmount = amount || 'to be discussed after reviewing the full scope';
  const fallbackTimeline = timeline || 'to be confirmed after checking the details';

  const prompt = `
Write a short, human Freelancer.com proposal.

Freelancer profile:
- AI Automation & Full-Stack Developer
- Skills: React, Next.js, Node.js, OpenAI, MongoDB, PHP, Laravel, Python
- Tone: confident, direct, professional, not spammy
- Sign-off name: Teo

Rules:
- 90 to 130 words
- Start by showing understanding of the project
- Mention 1 or 2 relevant implementation points
- Ask one smart question
- Do not use em dash
- Do not use contractions
- End exactly with:
Estimated budget: ${fallbackAmount}
Timeline: ${fallbackTimeline}
Thanks, Teo

Project title: ${project.title}
Project budget: ${project.budget || 'Unknown'}
Project skills: ${(project.skills || []).join(', ') || 'Unknown'}
Project description:
${project.description}
`;

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You write high-quality freelance proposals that sound natural and specific.' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.7
  });

  return response.choices[0]?.message?.content?.trim() || '';
}
