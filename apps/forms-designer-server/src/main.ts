import express, { Express, Request, Response } from 'express';
import { HashbrownGoogle } from '@hashbrownai/google';
import cors from 'cors';

const app: Express = express();
const port = process.env['PORT'] || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.post('/chat', async (req: Request, res: Response) => {
  const stream = HashbrownGoogle.stream.text({
    apiKey: process.env['GOOGLE_API_KEY'] as string,
    request: req.body,
  });

  res.header('Content-Type', 'octet-stream');

  for await (const chunk of stream) {
    res.write(chunk);
  }

  res.end();
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server is running on http://localhost:${port}`);
});
