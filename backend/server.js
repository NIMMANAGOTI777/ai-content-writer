const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const trendingWords = [
  'build mode', 'locked in', 'coming soon', 'only selected',
  'execution mode', 'real engineering', 'prototype ready', 'next level',
  'AI', 'startup', 'innovation', 'mentors', 'labs', 'industry', 'final demo'
];

app.post('/api/generate', async (req, res) => {
  try {
    const { topic, tone, contentTypes, trendMode, domain } = req.body;

    if (!topic) {
      return res.status(400).json({ success: false, error: 'Topic is required' });
    }

    const selectedTypes = contentTypes && contentTypes.length > 0 ? contentTypes : [
      'storyIdeas', 'reelIdeas', 'posterText', 'hooks', 'cta', 'seriesIdeas'
    ];

    const trendContext = trendMode
      ? `\nIncorporate trending words and phrases where appropriate: ${trendingWords.join(', ')}.`
      : '';

    const domainContext = domain ? `\nDomain/Industry context: ${domain}.` : '';

    const typeLabels = {
      storyIdeas: 'Story Ideas (for Instagram Stories)',
      reelIdeas: 'Reel Ideas (short video concepts)',
      posterText: 'Poster Text (bold, impactful text for posters)',
      announcement: 'Announcement (official announcements)',
      carouselIdeas: 'Carousel Ideas (multi-slide post concepts)',
      hooks: 'Hook Lines (attention-grabbing opening lines)',
      cta: 'CTA Lines (call-to-action phrases)',
      seriesIdeas: 'Series Ideas (content series concepts)',
    };

    const requestedSections = selectedTypes.map(type => `- ${typeLabels[type] || type}: Generate 5 unique ideas`).join('\n');

    const prompt = `You are an expert social media content strategist. Generate creative, engaging social media content ideas for the following:

Topic: "${topic}"
Tone: ${tone || 'Gen Z'}${domainContext}${trendContext}

Generate content for the following sections (5 ideas each):
${requestedSections}

Format your response as a JSON object with these exact keys based on requested sections:
${selectedTypes.map(t => `"${t}": [array of 5 strings]`).join(', ')}

Make the content energetic, platform-appropriate, and tailored to the ${tone || 'Gen Z'} tone. Each idea should be distinct and actionable. Return only valid JSON.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an expert social media content strategist who creates viral, engaging content ideas. Always respond with valid JSON only.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.9,
      max_tokens: Math.min(500 + selectedTypes.length * 400, 4000),
    });

    const responseText = completion.choices[0].message.content.trim();
    
    let parsedContent;
    try {
      parsedContent = JSON.parse(responseText);
    } catch (e) {
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsedContent = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse AI response as JSON');
      }
    }

    res.json({ success: true, content: parsedContent });
  } catch (error) {
    console.error('Error generating content:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate content'
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AI Content Planner API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
