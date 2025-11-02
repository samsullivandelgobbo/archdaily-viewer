/**
 * ArchDaily HTML Parser
 * Extracts project information, images, and content from ArchDaily HTML
 */

import * as cheerio from 'cheerio';

export interface ProjectMetadata {
  [key: string]: string;
}

export interface GalleryImage {
  number: number;
  alt: string;
  title: string;
  url: string;
  url_large: string;
  page_url: string;
}

export interface ParsedProject {
  title: string;
  metadata: ProjectMetadata;
  content: string;
  gallery_images: GalleryImage[];
}

/**
 * Extract the project title
 */
function extractProjectTitle($: cheerio.CheerioAPI): string {
  const titleElem = $('.afd-title-big').first();
  return titleElem.text().trim() || 'Untitled Project';
}

/**
 * Extract project metadata (architects, location, etc.)
 */
function extractMetadata($: cheerio.CheerioAPI): ProjectMetadata {
  const metadata: ProjectMetadata = {};

  // Extract architects
  const architectsElem = $('.afd-specs__architects');
  if (architectsElem.length) {
    const valueElem = architectsElem.find('.afd-specs__value');
    if (valueElem.length) {
      metadata['Architects'] = valueElem.text().trim();
    }
  }

  // Extract photographer
  const photographersElem = $('.afd-specs__photographers');
  if (photographersElem.length) {
    const valueElem = photographersElem.find('.afd-specs__value');
    if (valueElem.length) {
      metadata['Photographs'] = valueElem.text().trim();
    }
  }

  // Extract category and location from header
  const categoryElem = $('.afd-specs__header-category');
  if (categoryElem.length) {
    metadata['Category'] = categoryElem.text().trim();
  }

  const locationElem = $('.afd-specs__header-location');
  if (locationElem.length) {
    metadata['Location'] = locationElem.text().trim();
  }

  // Extract all specs from the main specs list
  $('.afd-specs__item').each((_, item) => {
    const $item = $(item);
    const keyElem = $item.find('.afd-specs__key');
    const valueElem = $item.find('.afd-specs__value');

    if (keyElem.length && valueElem.length) {
      const key = keyElem.text().trim().replace(/:$/, '');
      const value = valueElem.text().trim();
      if (!metadata[key]) {
        metadata[key] = value;
      }
    }
  });

  return metadata;
}

/**
 * Extract the main article text content
 */
function extractArticleContent($: cheerio.CheerioAPI): string {
  const article = $('article.afd-post-content');
  if (!article.length) {
    return '';
  }

  const contentParts: string[] = [];

  article.find('p').each((_, elem) => {
    const $elem = $(elem);

    // Skip if it's inside a figure or gallery section
    if ($elem.closest('figure').length || $elem.closest('ul.gallery-thumbs').length) {
      return;
    }

    const text = $elem.text().trim();
    // Skip empty paragraphs and certain UI elements
    if (text && !text.startsWith('#Tags') && text.length > 10) {
      contentParts.push(text);
    }
  });

  return contentParts.join('\n\n');
}

/**
 * Extract images from the Project Gallery section
 */
function extractGalleryImages($: cheerio.CheerioAPI): GalleryImage[] {
  const galleryImages: GalleryImage[] = [];

  // Find the Project Gallery section
  const gallerySection = $('#gallery-thumbs');
  if (!gallerySection.length) {
    return galleryImages;
  }

  // Process each gallery item
  gallerySection.find('li.gallery-thumbs-item').each((idx, item) => {
    const $item = $(item);
    const link = $item.find('a.gallery-thumbs-link');
    if (!link.length) {
      return;
    }

    const img = $item.find('img');
    if (!img.length) {
      return;
    }

    // Extract image information
    let imgUrl = img.attr('src') || '';

    // Try to get higher quality image URL
    let imgUrlLarge = imgUrl;
    if (imgUrl.includes('thumb_jpg')) {
      imgUrlLarge = imgUrl.replace('thumb_jpg', 'large_jpg');
    } else if (imgUrl.includes('medium_jpg')) {
      imgUrlLarge = imgUrl.replace('medium_jpg', 'large_jpg');
    }

    const imageData: GalleryImage = {
      number: idx + 1,
      alt: img.attr('alt') || '',
      title: img.attr('title') || '',
      url: imgUrl,
      url_large: imgUrlLarge,
      page_url: link.attr('href') || '',
    };

    galleryImages.push(imageData);
  });

  return galleryImages;
}

/**
 * Format all extracted data into a markdown document
 */
function formatMarkdown(
  title: string,
  metadata: ProjectMetadata,
  content: string,
  galleryImages: GalleryImage[]
): string {
  const mdParts: string[] = [];

  // Title
  mdParts.push(`# ${title}\n`);

  // Quick Stats (Key metadata at the top)
  const keyFields = ['Architects', 'Location', 'Category', 'Area', 'Project Year'];
  const quickStats = keyFields
    .filter((field) => metadata[field])
    .map((field) => `**${field}:** ${metadata[field]}`)
    .join(' · ');

  if (quickStats) {
    mdParts.push(`${quickStats}\n`);
  }

  // Main content
  if (content) {
    mdParts.push('## About This Project\n');
    // Split content into paragraphs for better readability
    const paragraphs = content.split('\n\n').filter(p => p.trim());
    mdParts.push(paragraphs.join('\n\n'));
    mdParts.push('');
  }

  // Detailed Metadata (all remaining fields)
  const displayedFields = new Set(['Architects', 'Location', 'Category', 'Area', 'Project Year']);
  const remainingMetadata = Object.entries(metadata).filter(
    ([key]) => !displayedFields.has(key)
  );

  if (remainingMetadata.length > 0) {
    mdParts.push('## Project Details\n');
    for (const [key, value] of remainingMetadata) {
      mdParts.push(`**${key}:** ${value}`);
    }
    mdParts.push('');
  }

  // Gallery with improved formatting
  if (galleryImages.length > 0) {
    mdParts.push(`## Gallery (${galleryImages.length} Images)\n`);
    mdParts.push('*All images shown in high resolution*\n');

    for (const img of galleryImages) {
      // Create a clean image reference
      const imageCaption = img.title || img.alt || `Image ${img.number}`;
      mdParts.push(`![${imageCaption}](${img.url_large})`);

      if (img.title && img.alt && img.title !== img.alt) {
        mdParts.push(`*${img.alt}*`);
      } else if (img.title) {
        mdParts.push(`*${img.title}*`);
      }
      mdParts.push('');
    }
  }

  return mdParts.join('\n');
}

/**
 * Main function to parse ArchDaily HTML
 */
export function parseArchdailyHtml(htmlContent: string): ParsedProject {
  const $ = cheerio.load(htmlContent);

  // Extract all components
  const title = extractProjectTitle($);
  const metadata = extractMetadata($);
  const content = extractArticleContent($);
  const gallery_images = extractGalleryImages($);

  return {
    title,
    metadata,
    content,
    gallery_images,
  };
}

/**
 * Convert parsed project to markdown
 */
export function projectToMarkdown(project: ParsedProject): string {
  return formatMarkdown(
    project.title,
    project.metadata,
    project.content,
    project.gallery_images
  );
}
