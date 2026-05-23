// pages/api/analyze-wine.js
// Claude APIへの中継エンドポイント
// APIキーはサーバー側だけに置き、クライアントには露出させない

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',  // 写真は最大10MB
    },
  },
};

export default async function handler(req, res) {
  // POSTのみ受け付ける
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // 簡易認証チェック（合言葉）
  const auth = req.headers['x-vin-pass'];
  if (!process.env.VIN_PASSWORD || auth !== process.env.VIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // APIキーチェック
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  const { image, mediaType } = req.body;
  if (!image) {
    return res.status(400).json({ error: 'No image provided' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mediaType || 'image/jpeg',
                data: image,
              },
            },
            {
              type: 'text',
              text: `このワインラベルの写真から、以下の情報を読み取って厳密にJSON形式のみで返してください。前後の説明文や\`\`\`は不要、純粋なJSONオブジェクトだけ返してください。

{
  "name": "ワインの銘柄名（英字/原語のまま）",
  "producer": "生産者・シャトー名・ドメーヌ名（カタカナまたは原語）",
  "year": "ヴィンテージ年（4桁数字のみ、不明なら空文字）",
  "color": "red / white / rose / sparkling のいずれか",
  "region": "産地（例：ボルドー、ブルゴーニュ、ナパ・ヴァレーなど、わかれば）",
  "grape": "主要品種（わかれば、わからなければ空文字）",
  "note": "このワインに関する豆知識を日本語で2〜3文。産地の特徴、品種、おすすめペアリングなど、ワイン初心者が楽しめる情報を含めて"
}

読み取れない項目は空文字を入れてください。ワインラベルでない場合は { "error": "ワインラベルが認識できませんでした" } を返してください。`,
            },
          ],
        }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Anthropic API error:', response.status, errText);
      return res.status(500).json({ error: 'API request failed' });
    }

    const data = await response.json();
    const textContent = data.content
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('');

    const cleaned = textContent.replace(/```json|```/g, '').trim();
    const result = JSON.parse(cleaned);

    return res.status(200).json(result);
  } catch (err) {
    console.error('Analysis error:', err);
    return res.status(500).json({ error: 'Analysis failed' });
  }
}
