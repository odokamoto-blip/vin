// pages/api/auth.js
// 合言葉チェック専用エンドポイント
// 正解なら success: true を返す

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { password } = req.body || {};

  if (!process.env.VIN_PASSWORD) {
    return res.status(500).json({ error: 'Password not configured' });
  }

  if (password === process.env.VIN_PASSWORD) {
    return res.status(200).json({ success: true });
  }

  return res.status(401).json({ success: false });
}
