export async function POST(req) {
  const { company } = await req.json();

  const prompt = `
Tu es un analyste financier expert.

Analyse l’entreprise suivante : ${company}

Structure :
1. 🧠 Business model
2. 🔥 Avantages concurrentiels
3. ⚠️ Risques majeurs
4. 📊 Analyse financière simplifiée
5. 📈 Potentiel long terme
6. ⭐ Score sur 10

Réponse claire, structurée, concise.
`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();

  return Response.json({
    analysis: data.choices[0].message.content,
  });
}