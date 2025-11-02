import { NextRequest, NextResponse } from 'next/server';
import { parseArchdailyHtml, projectToMarkdown } from '@/lib/parser';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }

    // Validate that it's an ArchDaily URL
    if (!url.includes('archdaily.com')) {
      return NextResponse.json(
        { error: 'Please provide a valid ArchDaily URL' },
        { status: 400 }
      );
    }

    // Fetch the HTML content
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch URL: ${response.statusText}` },
        { status: response.status }
      );
    }

    const htmlContent = await response.text();

    // Parse the HTML
    const parsedProject = parseArchdailyHtml(htmlContent);

    // Convert to markdown
    const markdown = projectToMarkdown(parsedProject);

    return NextResponse.json({
      success: true,
      project: parsedProject,
      markdown,
    });
  } catch (error) {
    console.error('Error parsing ArchDaily page:', error);
    return NextResponse.json(
      { error: 'Failed to parse ArchDaily page' },
      { status: 500 }
    );
  }
}
