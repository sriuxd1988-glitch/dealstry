import { NextRequest, NextResponse } from 'next/server';
import { DEALS } from '@/data/mock-data';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ dealId: string }> }
) {
  const { dealId } = await params;

  // Find deal by id or slug
  const deal = DEALS.find((d) => d.id === dealId || d.slug === dealId);

  let targetUrl = deal ? deal.outboundUrl : 'https://www.amazon.in';

  try {
    const urlObj = new URL(targetUrl);
    // Attach Dealstry SubID and affiliate attribution
    urlObj.searchParams.set('subid', 'dealstry_direct');
    urlObj.searchParams.set('utm_source', 'dealstry');
    urlObj.searchParams.set('utm_medium', 'affiliate');
    urlObj.searchParams.set('utm_campaign', deal?.slug || 'generic');
    targetUrl = urlObj.toString();
  } catch (e) {
    // URL was already formatted
  }

  // Redirect to merchant with HTTP 307 Temporary Redirect
  return NextResponse.redirect(targetUrl, 307);
}
