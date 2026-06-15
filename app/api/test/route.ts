export async function GET() {
  return Response.json({ 
    turso_url: !!process.env.TURSO_DATABASE_URL,
    turso_token: !!process.env.TURSO_AUTH_TOKEN,
    node_env: process.env.NODE_ENV,
  });
}