import results from '@/content/official-results.json';

export const dynamic = 'force-static';

export async function GET() {
  return Response.json(results, {
    headers: {
      'Cache-Control': 'public, max-age=300',
      'Content-Disposition': 'attachment; filename="dolphinbench-results.json"',
    },
  });
}
