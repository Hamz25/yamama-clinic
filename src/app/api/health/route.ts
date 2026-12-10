/** Health check for Docker / load balancers: GET /api/health → 200 {"status":"ok"}. */
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json({ status: 'ok', uptime: Math.round(process.uptime()) });
}
