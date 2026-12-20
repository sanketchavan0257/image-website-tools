export interface BlogSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  readMinutes: number;
  relatedTools: string[]; // tool slugs
  intro: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-compress-image-without-losing-quality',
    title: 'How to Compress an Image Without Losing Quality',
    description:
      'Learn how image compression works, which quality settings to use, and a simple step-by-step method to shrink JPG, PNG and WebP files without visible quality loss.',
    date: '2026-12-20',
    readMinutes: 5,
    relatedTools: ['image-compressor', 'image-resizer', 'webp-converter'],
    intro:
      'Large images slow down websites, fill up storage and get rejected by upload forms. The good news is that most pictures can be made dramatically smaller with no difference you can see. This guide explains how compression works and gives you a simple method you can follow.',
    sections: [
      {
        heading: 'Lossy and lossless compression',
        paragraphs: [
          'There are two kinds of image compression. Lossless compression rewrites the file in a more efficient way but keeps every pixel exactly the same. PNG uses this approach. Lossy compression removes tiny details that the human eye rarely notices. JPG and WebP use this approach and can reduce file size by 70 to 90 percent.',
          'For photographs, lossy compression is almost always the better choice. For logos, icons and screenshots with sharp text, lossless or high quality settings keep edges clean.',
        ],
      },
      {
        heading: 'A simple step-by-step method',
        paragraphs: ['Follow these steps in order for the best results.'],
        list: [
          'Resize first. If your picture is 4000 pixels wide but will be shown at 1200 pixels, resize it. This alone can cut the size by more than half.',
          'Choose the right format. Use JPG or WebP for photos, and PNG only when you need transparency or sharp graphics.',
          'Set the quality to between 70 and 85. This range usually looks identical to the original on normal screens.',
          'Compare the result with the original. Zoom in on faces and text. If you see blocky areas, raise the quality a little.',
          'Download and keep your original in case you need to edit it again.',
        ],
      },
      {
        heading: 'Common target sizes',
        paragraphs: [
          'Many forms and portals ask for a specific file size. A passport photo is often limited to 50 to 200 KB, a document scan to 500 KB or 1 MB, and website images are best kept under 200 KB. If the compressor cannot reach the target at a reasonable quality, reduce the pixel dimensions and try again.',
        ],
      },
      {
        heading: 'Mistakes to avoid',
        paragraphs: [
          'Do not compress the same JPG again and again, because each round removes more detail. Always start from the original file. Avoid very low quality values for pictures that contain text, and do not enlarge a small picture to make it look bigger, because that only adds blur.',
        ],
      },
      {
        heading: 'Privacy when compressing',
        paragraphs: [
          'Free online compressors often upload your pictures to a server. PixiForge processes images inside your own browser, so the files stay on your device while they are being compressed.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-resize-images-for-social-media',
    title: 'How to Resize Images for Instagram, YouTube, LinkedIn and WhatsApp',
    description:
      'The right image sizes for popular social media platforms and a quick way to resize your pictures without stretching or blurring them.',
    date: '2026-12-19',
    readMinutes: 5,
    relatedTools: ['image-resizer', 'image-cropper', 'image-aspect-ratio-calculator'],
    intro:
      'Every platform shows images in its own shape and size. If your picture does not match, the platform will crop it for you, often cutting off the most important part. Resizing it yourself gives you control over what people see.',
    sections: [
      {
        heading: 'Recommended sizes',
        paragraphs: ['These sizes work well in 2026, but platforms occasionally change their layouts, so treat them as a starting point.'],
        list: [
          'Instagram feed post: 1080 x 1080 pixels (square) or 1080 x 1350 pixels (portrait 4:5).',
          'Instagram story and reel cover: 1080 x 1920 pixels (9:16).',
          'YouTube thumbnail: 1280 x 720 pixels (16:9), under 2 MB.',
          'LinkedIn profile picture: 400 x 400 pixels, and banner: 1584 x 396 pixels.',
          'Facebook cover photo: about 820 x 312 pixels.',
          'WhatsApp profile picture: at least 500 x 500 pixels (square).',
        ],
      },
      {
        heading: 'Resize or crop?',
        paragraphs: [
          'Resizing changes the number of pixels but keeps the whole picture. Cropping removes part of the picture. When the shape of your photo is different from the shape the platform wants, you need to crop first and then resize. If you only resize, the picture will be stretched or squashed.',
        ],
      },
      {
        heading: 'Steps for a clean result',
        paragraphs: ['A reliable workflow looks like this.'],
        list: [
          'Decide the target shape, for example 1:1 or 16:9.',
          'Crop the picture to that ratio so the main subject stays in the centre.',
          'Resize it to the recommended pixel size with the aspect ratio lock turned on.',
          'Export as JPG for photos or PNG for graphics with text.',
        ],
      },
      {
        heading: 'Keep it sharp',
        paragraphs: [
          'Start with the largest, highest quality version you have. Scaling a picture down keeps it crisp, while scaling it up makes it blurry. If your original is smaller than the target size, use a different picture rather than enlarging it.',
        ],
      },
    ],
  },
  {
    slug: 'jpg-vs-png-vs-webp-which-format-to-use',
    title: 'JPG vs PNG vs WebP: Which Image Format Should You Use?',
    description:
      'A plain-language comparison of JPG, PNG and WebP, covering quality, file size, transparency and when to choose each format.',
    date: '2026-12-18',
    readMinutes: 5,
    relatedTools: ['jpg-to-png', 'png-to-jpg', 'webp-converter'],
    intro:
      'Choosing the wrong image format can make a picture blurry, huge or unsupported. This article explains the three most common formats in simple terms so you can pick the right one every time.',
    sections: [
      {
        heading: 'JPG (JPEG)',
        paragraphs: [
          'JPG is the standard format for photographs. It uses lossy compression to keep files small and is supported everywhere. Its weaknesses are that it cannot store transparency and that sharp lines and text can look slightly fuzzy at low quality.',
        ],
      },
      {
        heading: 'PNG',
        paragraphs: [
          'PNG uses lossless compression, so every pixel is preserved. It supports transparent backgrounds, which makes it the best choice for logos, icons, screenshots and graphics. The trade-off is file size: a photo saved as PNG can be five to ten times larger than the same photo as JPG.',
        ],
      },
      {
        heading: 'WebP',
        paragraphs: [
          'WebP is a modern format created for the web. It can do both lossy and lossless compression and also supports transparency. A WebP file is usually 25 to 35 percent smaller than a comparable JPG, which helps pages load faster. All current browsers support it, but some older programs and print services do not.',
        ],
      },
      {
        heading: 'Quick comparison',
        paragraphs: ['Use this list as a shortcut.'],
        list: [
          'Photo for sharing or email: JPG.',
          'Logo, icon or graphic with transparency: PNG.',
          'Website images where speed matters: WebP.',
          'Screenshot with text: PNG.',
          'Printing at a shop: JPG, or whatever the shop asks for.',
        ],
      },
      {
        heading: 'Converting between formats',
        paragraphs: [
          'You can convert any of these formats into another. Keep in mind that converting a low quality JPG to PNG does not restore lost detail, and converting a PNG with transparency to JPG replaces the transparent area with a solid colour. Always keep a copy of the original file.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-remove-background-from-a-photo',
    title: 'How to Remove the Background From a Photo (Free and Easy)',
    description:
      'Step-by-step instructions to remove the background from a photo, plus tips for clean edges on hair, products and portraits.',
    date: '2026-12-17',
    readMinutes: 5,
    relatedTools: ['bg-remover', 'image-cropper', 'png-to-jpg'],
    intro:
      'A clean background makes products look professional, portraits look polished and designs easier to reuse. You no longer need expensive software to do it. Here is how to remove a background and get a good result.',
    sections: [
      {
        heading: 'Choose a good starting photo',
        paragraphs: [
          'The quality of the cutout depends heavily on the photo. Pick a sharp picture with good lighting where the subject stands out from the background. A person in a dark shirt against a light wall is easy. A grey product on a grey table is difficult.',
        ],
      },
      {
        heading: 'Steps',
        paragraphs: ['The process takes less than a minute.'],
        list: [
          'Open the Background Remover and upload your photo.',
          'Wait for the automatic cutout to finish.',
          'Use the before and after slider to check the edges.',
          'Touch up any mistakes with the eraser or restore brush.',
          'Pick a new background: transparent, white, a solid colour or a gradient.',
          'Download the result as PNG for transparency or JPG with a solid background.',
        ],
      },
      {
        heading: 'Tips for better edges',
        paragraphs: [
          'Hair, fur and glass are the hardest parts. Zoom in and use a small brush to refine them. If the subject has a thin outline of the old background, shrink the edge slightly. Soft shadows can be kept or removed depending on how natural you want the picture to look.',
        ],
      },
      {
        heading: 'Where to use cutouts',
        paragraphs: [
          'Marketplaces often require a pure white background. Passport and ID photos need a plain colour. Designers use transparent PNG cutouts for posters, thumbnails and presentations. Choose the background that matches the rules of the place where you will use the picture.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-convert-images-to-pdf',
    title: 'How to Convert Images to PDF (and PDF to Images)',
    description:
      'A practical guide to combining photos and scans into a single PDF file, and turning PDF pages back into JPG or PNG images.',
    date: '2026-12-16',
    readMinutes: 4,
    relatedTools: ['image-to-pdf', 'pdf-to-image', 'image-compressor'],
    intro:
      'Applications, banks and government portals often ask for documents in PDF format, but most of us have photos on our phone. Combining pictures into one PDF takes only a minute when you know the steps.',
    sections: [
      {
        heading: 'Take good photos of your documents',
        paragraphs: [
          'Place the document on a flat, plain surface in bright, even light. Hold the phone straight above it so the page does not look tilted, and keep the whole page inside the frame. Avoid shadows across the text.',
        ],
      },
      {
        heading: 'Create a PDF from images',
        paragraphs: ['Follow these steps.'],
        list: [
          'Open the Image to PDF tool and add your pictures.',
          'Drag the pictures into the correct page order.',
          'Choose the page size, such as A4, and the margin.',
          'Create the PDF and download it.',
        ],
      },
      {
        heading: 'Keeping the PDF small',
        paragraphs: [
          'Phone photos are large, so a PDF made from several of them can easily reach 20 MB. Compress each picture before converting. A document photo at around 200 to 400 KB is normally still readable, and the final PDF stays small enough to email or upload.',
        ],
      },
      {
        heading: 'Turn PDF pages into images',
        paragraphs: [
          'Sometimes you need the opposite: a single page as a picture for chat apps or a presentation. The PDF to Image tool renders each page as a PNG or JPG. Use PNG for pages with a lot of text and a higher scale for sharper results.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-image-metadata-and-how-to-remove-it',
    title: 'What Is Image Metadata (EXIF) and How to Remove It',
    description:
      'Photos can secretly contain your location, device and date. Learn what EXIF metadata is, why it matters for privacy and how to remove it before sharing.',
    date: '2026-12-15',
    readMinutes: 4,
    relatedTools: ['image-metadata-viewer', 'image-metadata-remover'],
    intro:
      'Every photo from a phone or camera carries hidden information. Most people never see it, but anyone who receives the original file can. Understanding metadata helps you decide what you are sharing.',
    sections: [
      {
        heading: 'What is EXIF data?',
        paragraphs: [
          'EXIF stands for Exchangeable Image File Format. It stores technical details inside the picture file, such as the date and time, the camera or phone model, lens settings, orientation and, if location services are on, the GPS coordinates of where the photo was taken.',
        ],
      },
      {
        heading: 'Why it matters for privacy',
        paragraphs: [
          'A photo taken at your home and sent as an original file can reveal where you live. Pictures posted for selling items online can show your location to strangers. Many large social networks remove most metadata when you upload, but messaging apps that send original files, email and some websites do not.',
        ],
      },
      {
        heading: 'How to check a photo',
        paragraphs: [
          'Use the Image Metadata Viewer to open a picture and see what it contains. Look for GPS latitude and longitude, the device model and the capture date.',
        ],
      },
      {
        heading: 'How to remove it',
        paragraphs: ['Removing metadata is quick.'],
        list: [
          'Open the Image Metadata Remover and add your photos.',
          'Run the cleaning process.',
          'Download the cleaned pictures; they look the same but without hidden data.',
          'Optionally open them in the viewer to confirm the data is gone.',
        ],
      },
      {
        heading: 'A good habit',
        paragraphs: [
          'Clean photos before sharing them publicly, especially those taken at home, at your workplace or at your children’s school. You can also turn off location tagging in your camera settings.',
        ],
      },
    ],
  },
  {
    slug: 'image-size-requirements-for-online-forms',
    title: 'How to Meet Photo Size Requirements for Online Forms and Exams',
    description:
      'Forms often demand a photo or signature of an exact size in KB and pixels. Here is a simple method to resize and compress pictures to meet those rules.',
    date: '2026-12-14',
    readMinutes: 4,
    relatedTools: ['image-resizer', 'image-compressor', 'image-size-checker'],
    intro:
      'Job applications, exam registrations and government portals frequently reject photos because the file is too big, too small or the wrong dimensions. A short routine fixes this every time.',
    sections: [
      {
        heading: 'Read the rules carefully',
        paragraphs: [
          'Most portals specify three things: the file format (usually JPG or JPEG), the dimensions in pixels or centimetres, and a file size range such as 20 to 50 KB. Write these down before you start.',
        ],
      },
      {
        heading: 'Step-by-step method',
        paragraphs: ['Work in this order.'],
        list: [
          'Check your current picture with the Image Size Checker to see its size and dimensions.',
          'Crop it so the face or signature fills the frame correctly.',
          'Resize to the pixel dimensions required, for example 200 x 230 pixels.',
          'Compress until the file size falls inside the allowed range.',
          'Check the result again and make sure it is still clear.',
        ],
      },
      {
        heading: 'If the file is too small',
        paragraphs: [
          'Some portals have a minimum size as well, for example at least 20 KB. If compression made the picture too small, increase the quality setting or the pixel dimensions slightly until it is inside the range.',
        ],
      },
      {
        heading: 'Signature photos',
        paragraphs: [
          'Sign with a dark pen on plain white paper, take a straight well-lit photo, crop closely around the signature and then follow the same resize and compress steps. Avoid shadows and creases.',
        ],
      },
    ],
  },
  {
    slug: 'tips-to-make-your-website-images-load-faster',
    title: '7 Tips to Make Your Website Images Load Faster',
    description:
      'Images are usually the heaviest part of a web page. These seven practical tips will help your site load faster and improve user experience and SEO.',
    date: '2026-12-13',
    readMinutes: 5,
    relatedTools: ['image-compressor', 'webp-converter', 'image-resizer'],
    intro:
      'Page speed affects how visitors feel about your site and how search engines rank it. Because images often make up most of a page’s weight, optimising them is the easiest speed win available.',
    sections: [
      {
        heading: 'The seven tips',
        paragraphs: ['Apply as many of these as you can.'],
        list: [
          'Resize images to the size they are actually displayed at, not the size your camera produced.',
          'Compress photos at around 75 to 85 percent quality.',
          'Use modern formats such as WebP where possible.',
          'Lazy load images below the fold so they load only when needed.',
          'Always set width and height attributes to avoid layout jumps.',
          'Use descriptive file names and alt text, which also help SEO.',
          'Serve small icons as SVG or inline Base64 instead of many separate files.',
        ],
      },
      {
        heading: 'Why it matters for SEO',
        paragraphs: [
          'Search engines measure loading performance as part of their page experience signals. Large unoptimised images slow down the Largest Contentful Paint, which can hurt rankings and increase the number of people who leave before the page appears.',
        ],
      },
      {
        heading: 'Make it a routine',
        paragraphs: [
          'Optimise every image before you upload it. A simple routine of resizing, compressing and converting to WebP takes less than a minute per picture and keeps your site fast as it grows.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
