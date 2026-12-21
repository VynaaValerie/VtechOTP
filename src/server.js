import app from './app.js';

const PORT = Number(process.env.PORT || 3080);

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`VTechOTP Global Landing Page listening on http://localhost:${PORT}`);
  });
}

export default app;
