import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  // Stub response (no payment integration in demo)
  res.status(200).json({ id: 'chk_' + Math.random().toString(36).slice(2), status: 'ok' });
}
