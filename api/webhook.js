export default function handler(req, res) {
    const VERIFY_TOKEN = process.env.VERIFY_TOKEN;

    // 🔹 VERIFICATION (GET)
    if (req.method === 'GET') {
        const mode = req.query['hub.mode'];
        const token = req.query['hub.verify_token'];
        const challenge = req.query['hub.challenge'];

        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            return res.status(200).send(challenge);
        }

        return res.status(403).send('Forbidden');
    }

    // 🔹 RECEIVE MESSAGE (POST)
    if (req.method === 'POST') {
        console.log('📩 Incoming:', req.body);
        return res.status(200).send('EVENT_RECEIVED');
    }

    return res.status(405).send('Method Not Allowed');
}