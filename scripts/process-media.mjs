/**
 * Media Processing Script
 * Reads from kanga/Media, processes with sharp, outputs responsive AVIF/WebP to site/public/media
 * Generates content/media.json manifest with metadata
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');
const SITE_ROOT = path.resolve(__dirname, '..');
const SOURCE_DIR = path.join(PROJECT_ROOT, 'Media');
const OUTPUT_DIR = path.join(SITE_ROOT, 'public/media');
const MANIFEST_PATH = path.join(SITE_ROOT, 'content/media.json');
const NOTES_PATH = path.join(SITE_ROOT, 'docs/MEDIA-NOTES.md');

const WIDTHS = [640, 960, 1440, 2200];
const FORMATS = ['avif', 'webp'];

const FILES = [
  { original: '672673506_2878740569131096_6237661530729271633_n.jpg', slug: 'TBD-after-inspection-01', usage: 'unknown; inspect first' },
  { original: '684161298_122179346324926808_2443492478601174599_n.jpg', slug: 'TBD-after-inspection-02', usage: 'unknown; inspect first' },
  { original: '684270420_122179346156926808_8669387127673858058_n.jpg', slug: 'TBD-after-inspection-03', usage: 'unknown; inspect first' },
  { original: 'admin block closeup.jpg', slug: 'admin-block-closeup', usage: ['campus/facilities', 'founders-legacy'] },
  { original: 'admin block perspective 2.jpg', slug: 'admin-block-perspective', usage: ['about/our-story', 'campus/facilities', 'visit-open-days'] },
  { original: 'administration block.jpg', slug: 'administration-block', usage: ['campus', 'admissions/fees-requirements', 'about'] },
  { original: 'assembly.jpg', slug: 'assembly', usage: ['founders-legacy', 'campus/founders-park'] },
  { original: 'band during assembly.jpg', slug: 'band-during-assembly', usage: ['home life section', 'student-life/music-choir', 'traditions'] },
  { original: 'band portrait.jpg', slug: 'band-portrait', usage: ['student-life/music-choir', 'pathways/arts-sports-science'] },
  { original: 'central aren aportrait.jpg', slug: 'central-arena-portrait', usage: ['student-life/sports-athletics'], note: 'Original filename has a typo; handle exactly as central aren aportrait.jpg.' },
  { original: 'central arena.jpg', slug: 'central-arena', usage: ['home life section', 'campus/facilities', 'sports-athletics', 'gallery'] },
  { original: 'gate at night.jpg', slug: 'gate-at-night', usage: ['campus', '404 page', 'gallery', 'possible alternate hero'] },
  { original: 'kanga band.jpg', slug: 'kanga-band', usage: ['student-life/music-choir', 'home pathways row (Arts)'] },
  { original: 'kanga students lin library.jpg', slug: 'kanga-students-in-library', usage: ['academics', 'library-laboratories', 'social-sciences', 'home pathways row'], note: 'Original filename has a typo (lin).' },
  { original: 'kanga trophy.webp', slug: 'kanga-trophy', usage: ['home results highlight', 'academics', 'kcse-results', 'merit-awards'] },
  { original: 'school bus.jpg', slug: 'school-bus', usage: ['about/location', 'contact/directions'] },
  { original: 'students assembled.jpg', slug: 'students-assembled', usage: ['home hero alternate', 'about/traditions', 'admissions', 'student-leadership', 'parents-pta'] },
  { original: 'students at county assembly tour.jpg', slug: 'students-county-assembly-tour-1', usage: ['clubs-societies', 'humanities department', 'home life section'] },
  { original: 'students celebrating.jpg', slug: 'students-celebrating', usage: ['home life section', 'kcse-results', 'student-life overview', 'news', 'alumni'] },
  { original: 'students county assembly tour 2.jpg', slug: 'students-county-assembly-tour-2', usage: ['clubs-societies', 'humanities department'] },
  { original: 'students gathered.jpg', slug: 'students-gathered', usage: ['vision-mission-values', 'boarding', 'guidance-counselling', 'alumni/events'] },
  { original: 'students in assembly.jpg', slug: 'students-in-assembly', usage: ['about', 'founders-park', 'home life section'] },
  { original: 'students in computer lab.jpg', slug: 'students-in-computer-lab', usage: ['academics', 'stem pathway', 'home pathways row', 'technical-applied-sciences'] },
  { original: 'students seated.jpg', slug: 'students-seated', usage: ['departments', 'boarding', 'spiritual-life', 'social-sciences'] },
  { original: 'students walking infornt of admin block.jpg', slug: 'students-walking-admin-block', usage: ['about/our-story', 'how-to-join', 'community'], note: 'Original filename has a typo (infornt).' },
  { original: 'the school gate.jpg', slug: 'the-school-gate', usage: ['home hero', 'campus', 'contact', 'about/location', 'our-story'] },
  { original: 'logo.png', slug: 'logo', usage: ['brand/logo'] },
];

const HERO_CANDIDATES = ['the-school-gate', 'students-assembled', 'gate-at-night', 'central-arena'];

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function generateAlt(slug) {
  const words = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return 'Kanga High School - ' + words;
}

function inspectImage(filePath) {
  return sharp(filePath).metadata();
}

async function processImage(file) {
  const sourcePath = path.join(SOURCE_DIR, file.original);
  const outSlug = file.slug;
  const outDir = path.join(OUTPUT_DIR, outSlug);
  
  if (!fs.existsSync(sourcePath)) {
    console.warn('Missing source: ' + file.original);
    return null;
  }

  const metadata = await inspectImage(sourcePath);
  const { width, height, format } = metadata;
  const aspectRatio = width / height;
  const isLandscape = width > height;
  const isHeroCandidate = HERO_CANDIDATES.includes(outSlug);
  const isLowRes = width < 1600;

  fs.mkdirSync(outDir, { recursive: true });

  const results = { formats: {} };

  for (const fmt of FORMATS) {
    results.formats[fmt] = {};
    for (const w of WIDTHS) {
      const h = Math.round(w / aspectRatio);
      const outPath = path.join(outDir, outSlug + '-' + w + 'w.' + fmt);
      await sharp(sourcePath)
        .resize(w, h, { fit: 'inside', withoutEnlargement: true })
        .toFormat(fmt, { quality: 80 })
        .toFile(outPath);
      results.formats[fmt][w] = { width: w, height: h, path: '/media/' + outSlug + '/' + outSlug + '-' + w + 'w.' + fmt };
    }
  }

  // Generate tiny blurred placeholder (base64)
  const placeholderBuffer = await sharp(sourcePath)
    .resize(20, Math.round(20 / aspectRatio), { fit: 'inside' })
    .blur(10)
    .webp({ quality: 20 })
    .toBuffer();
  const placeholder = 'data:image/webp;base64,' + placeholderBuffer.toString('base64');

  // Focal point - default center, can be adjusted manually
  const focalPoint = { x: 0.5, y: 0.5 };

  return {
    slug: outSlug,
    original: file.original,
    width,
    height,
    format,
    aspectRatio,
    isLandscape,
    isLowRes,
    isHeroCandidate,
    alt: generateAlt(outSlug),
    focalPoint,
    placeholder,
    usage: file.usage,
    note: file.note,
    processedAt: new Date().toISOString(),
  };
}

async function main() {
  console.log('Processing media...');
  console.log('Source: ' + SOURCE_DIR);
  console.log('Output: ' + OUTPUT_DIR);
  console.log('Manifest: ' + MANIFEST_PATH);
  
  const manifest = [];
  const notes = [];

  for (const file of FILES) {
    console.log('Processing: ' + file.original);
    const entry = await processImage(file);
    if (entry) {
      manifest.push(entry);
      if (entry.isLowRes) {
        notes.push('LOW RESOLUTION: ' + file.original + ' (' + entry.width + 'px wide) - not suitable for full-bleed hero use');
      }
      if (entry.slug.startsWith('TBD')) {
        notes.push('UNLABELLED: ' + file.original + ' -> slug: ' + entry.slug + ' - needs manual inspection and renaming');
      }
    }
  }

  // Ensure output directories exist
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.mkdirSync(path.dirname(NOTES_PATH), { recursive: true });

  // Write manifest
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log('Manifest written to ' + MANIFEST_PATH);

  // Write notes
  const notesContent = '# Media Processing Notes\n\nGenerated: ' + new Date().toISOString() + '\n\n## Flags\n' + notes.map(n => '- ' + n).join('\n') + '\n\n## Manual Inspection Required\nThe following images have TBD slugs and need manual review:\n' + FILES.filter(f => f.slug.startsWith('TBD')).map(f => '- ' + f.original + ' -> current slug: ' + f.slug).join('\n') + '\n\n## Hero Candidates\n' + HERO_CANDIDATES.map(s => '- ' + s).join('\n') + '\n\n## Missing from Source (Gaps)\n- Dormitories\n- Dining hall\n- Science laboratories\n- Classrooms\n- Sports action shots\n- Choir performance\n- Uniform detail\n- Principal and staff portraits\n- Alumni portraits\n- Aerial campus shot\n- Short hero video loop (optional, 10-15s, muted, under 4 MB)\n';
  fs.writeFileSync(NOTES_PATH, notesContent);
  console.log('Notes written to ' + NOTES_PATH);
  console.log('Done!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
