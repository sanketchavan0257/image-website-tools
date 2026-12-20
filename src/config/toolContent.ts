export interface ToolExtraContent {
  overview: string;
  useCases: string[];
  tips: string[];
}

/**
 * Extra, human-written page content for every tool page (shown below the tool).
 * Key = tool slug. This is the "publisher content" that AdSense and Google look for.
 */
export const TOOL_CONTENT: Record<string, ToolExtraContent> = {
  'bg-remover': {
    overview:
      'The Background Remover separates the main subject of a photo from everything behind it and gives you a clean cutout. It is useful whenever you need a product on pure white, a portrait on a solid studio colour, or a logo on a transparent canvas. The cutout is generated automatically, so you can check the result with the before and after slider and touch up small mistakes with the eraser and restore brushes before downloading.',
    useCases: [
      'Marketplace product photos on a plain white background for Amazon, Flipkart or Shopify listings.',
      'Passport, ID and profile pictures that need a solid blue, white or grey background.',
      'Transparent PNG logos, stickers and design assets for presentations and social posts.',
    ],
    tips: [
      'Start with a sharp photo where the subject has good contrast with the background; hair and fur cut out best on simple backgrounds.',
      'Zoom in and use the eraser or restore brush on edges after the automatic cutout instead of re-uploading.',
      'Export as PNG to keep transparency. JPG cannot store transparent pixels.',
    ],
  },
  'image-resizer': {
    overview:
      'The Image Resizer changes the width and height of your pictures to the exact size you need. You can type pixel values, resize by percentage, or pick a social media preset. Resizing is the fastest way to make a large camera photo fit an upload limit, a website layout or a form that asks for a specific dimension, and it also reduces file size at the same time.',
    useCases: [
      'Making profile photos, thumbnails and banners for Instagram, YouTube, LinkedIn and WhatsApp.',
      'Meeting the exact pixel size required by government, exam and job application portals.',
      'Shrinking big phone photos before emailing them or adding them to a website.',
    ],
    tips: [
      'Keep the aspect ratio lock on so the picture is not stretched or squashed.',
      'Scale down rather than up. Enlarging a small picture always costs sharpness.',
      'For print, choose centimetres or inches and set the DPI to 300 for sharp results.',
    ],
  },
  'image-compressor': {
    overview:
      'The Image Compressor reduces the file size of JPG, PNG and WebP images while keeping them looking almost identical. Smaller images upload faster, load faster on websites and fit inside email and form size limits. You control the quality level, so you can choose between the smallest possible file and the best possible detail.',
    useCases: [
      'Getting a photo under 100 KB, 200 KB or 1 MB for an online application form.',
      'Speeding up a website or blog by shrinking the images used on each page.',
      'Sending many photos over WhatsApp or email without hitting attachment limits.',
    ],
    tips: [
      'A quality value between 70 and 85 usually gives a big size reduction with no visible loss.',
      'Photos compress much better than screenshots, logos or text graphics.',
      'If the file is still too large, reduce the pixel dimensions with the Image Resizer first and then compress.',
    ],
  },
  'image-cropper': {
    overview:
      'The Image Cropper lets you cut away the parts of a picture you do not need and keep only the area that matters. You can drag a free-form box or lock a ratio such as 1:1, 4:3 or 16:9. Cropping improves composition, removes distracting edges and prepares pictures for places that expect a fixed shape.',
    useCases: [
      'Square crops for profile pictures and Instagram posts.',
      'Cutting a face or product out of a larger group photo or screenshot.',
      'Removing borders, watermark areas or empty space from scanned documents.',
    ],
    tips: [
      'Choose the ratio first, then move the crop box, so the final shape is correct the first time.',
      'Leave a little breathing room around faces and products instead of cropping too tight.',
      'Crop before compressing, because a smaller picture produces a smaller file.',
    ],
  },
  'image-size-checker': {
    overview:
      'The Image Size Checker tells you the file size, dimensions and format of any picture in a single glance. It is a quick way to confirm whether an image already meets an upload requirement before you spend time editing it. Nothing is uploaded; the numbers are read directly from the file on your device.',
    useCases: [
      'Checking if a photo is within the KB or MB limit asked by a form.',
      'Comparing the size of several versions of the same image.',
      'Confirming the pixel dimensions before placing an image in a design.',
    ],
    tips: [
      'File size and pixel size are different things. A big pixel size does not always mean a big file.',
      'Check the format too; PNG files are usually much larger than JPG for photographs.',
      'If the file is too big, send it to the Compressor or Resizer after checking.',
    ],
  },
  'jpg-to-png': {
    overview:
      'The JPG to PNG Converter changes JPEG pictures into PNG files. PNG is a lossless format that supports transparency and is preferred for logos, screenshots, icons and images that will be edited again. Converting does not add detail that was not in the JPG, but it stops any further quality loss from repeated saving.',
    useCases: [
      'Preparing images for editing software where repeated saving must not reduce quality.',
      'Turning a logo or graphic into PNG before removing its background.',
      'Meeting a site or tool that only accepts PNG files.',
    ],
    tips: [
      'PNG files are larger than JPG. Use PNG only when you need it.',
      'Converting a low quality JPG to PNG will not make it sharper.',
      'Combine with the Background Remover if you need a transparent PNG.',
    ],
  },
  'png-to-jpg': {
    overview:
      'The PNG to JPG Converter turns PNG images into compact JPEG files. JPG is the most widely supported format for photos and produces much smaller files, which is ideal for sharing, uploading and publishing. Transparent areas of a PNG are filled with a solid colour, because JPG cannot store transparency.',
    useCases: [
      'Reducing the size of large PNG screenshots and photos.',
      'Uploading to portals that accept only JPG or JPEG.',
      'Preparing images for email, messaging and websites.',
    ],
    tips: [
      'Pick a white or matching background colour for transparent areas before converting.',
      'Use a quality of about 85 for a good balance between size and detail.',
      'Keep your original PNG if you may need transparency later.',
    ],
  },
  'webp-converter': {
    overview:
      'The WebP Converter converts images to and from the modern WebP format. WebP files are typically much smaller than JPG or PNG at the same visual quality, which makes websites load faster and saves storage. It also converts WebP pictures back to JPG or PNG when an older app or site does not accept them.',
    useCases: [
      'Optimising website images to improve page speed and Core Web Vitals.',
      'Converting downloaded WebP pictures into JPG or PNG for editing or printing.',
      'Reducing storage for large photo libraries.',
    ],
    tips: [
      'All modern browsers support WebP, but some older software does not, so keep a JPG copy if needed.',
      'Try quality 75 to 85 for photos on websites.',
      'WebP can store transparency, so it can replace PNG for many web graphics.',
    ],
  },
  'image-to-base64': {
    overview:
      'The Image to Base64 tool encodes a picture as a text string that can be placed directly inside HTML, CSS, JSON or an API request. This removes the need for a separate image file for very small graphics, and is common when working with web development and email templates.',
    useCases: [
      'Embedding small icons or logos directly in CSS or HTML as data URIs.',
      'Sending an image inside a JSON payload to an API.',
      'Including images in HTML emails without external hosting.',
    ],
    tips: [
      'Base64 makes data about one third larger, so use it only for small images.',
      'Compress the image first to keep the string short.',
      'Include the data URI prefix when using the result in an img tag or CSS.',
    ],
  },
  'base64-to-image': {
    overview:
      'The Base64 to Image tool decodes a Base64 text string back into a normal picture that you can preview and download. It is useful when you receive image data from an API, a database or a code snippet and want to see or save the actual file.',
    useCases: [
      'Viewing images returned by an API response.',
      'Recovering a picture saved as text in a database or log.',
      'Debugging data URIs found in HTML or CSS.',
    ],
    tips: [
      'Paste the full string, including the data prefix if you have it.',
      'Remove line breaks or spaces if decoding fails.',
      'Check the format after decoding; it may be PNG, JPG or WebP.',
    ],
  },
  'image-to-pdf': {
    overview:
      'The Image to PDF Converter combines one or more pictures into a single PDF document. This is handy for submitting scanned documents, certificates, receipts and photos where a PDF is required. You can arrange the order of pages before creating the file.',
    useCases: [
      'Merging photographed or scanned pages into one PDF for applications.',
      'Sending several receipts or bills as a single file.',
      'Creating a simple photo album or portfolio PDF.',
    ],
    tips: [
      'Put pages in the correct order before exporting.',
      'Compress large photos first so the PDF stays small.',
      'Use well-lit, straight photos of documents for the clearest result.',
    ],
  },
  'pdf-to-image': {
    overview:
      'The PDF to Image Converter turns each page of a PDF into a picture file. This lets you share a single page, use it in a presentation or edit it like any other image. Each page is rendered in your browser, so the document stays on your device.',
    useCases: [
      'Saving one page of a PDF as a JPG or PNG to share on chat apps.',
      'Using a PDF page inside a slide deck or document.',
      'Extracting pictures of pages for editing or annotation.',
    ],
    tips: [
      'Choose PNG for text-heavy pages and JPG for photographic pages.',
      'Higher scale or DPI gives sharper text but larger files.',
      'Very large PDFs may take a little longer to render.',
    ],
  },
  'image-rotator': {
    overview:
      'The Image Rotator turns pictures by 90 degrees or by any custom angle. It fixes photos that were taken sideways, straightens tilted scans and lets you adjust the orientation of artwork. The rotated result can be downloaded in the format you prefer.',
    useCases: [
      'Fixing sideways photos from a phone or camera.',
      'Straightening a slightly tilted scanned document.',
      'Rotating several pictures at once for a consistent orientation.',
    ],
    tips: [
      'Use 90 degree steps for orientation fixes and small angles for straightening.',
      'Rotating by a custom angle adds empty corners that you may want to crop.',
      'Rotate before cropping for the best composition.',
    ],
  },
  'image-flipper': {
    overview:
      'The Image Flipper mirrors a picture horizontally or vertically. A flip is different from a rotation: it creates a mirror image. This is useful for correcting selfies that were saved mirrored, creating symmetrical designs and preparing artwork.',
    useCases: [
      'Correcting mirrored selfies or scanned text.',
      'Creating mirrored versions of a picture for design variations.',
      'Preparing artwork for transfer or print.',
    ],
    tips: [
      'Horizontal flip swaps left and right; vertical flip swaps top and bottom.',
      'Be careful with pictures that contain text or logos, which will look reversed.',
      'Flip is lossless in terms of pixels, so there is no quality loss.',
    ],
  },
  'round-image-maker': {
    overview:
      'The Round Image Maker crops a picture into a circle and exports it with a transparent background. Circular pictures are common for profile photos, avatars, team pages and social media icons.',
    useCases: [
      'Circular profile pictures for websites, apps and social media.',
      'Team and author photos for About pages.',
      'Round logos and badges for presentations.',
    ],
    tips: [
      'Centre the face or subject before applying the round crop.',
      'Export as PNG to keep the transparent corners.',
      'Start with a square picture for the best circle.',
    ],
  },
  'image-border-maker': {
    overview:
      'The Image Border Maker adds a coloured frame around your picture. You can control the thickness and colour to match your brand or style. Borders help photos stand out on social media and give pictures a finished, framed appearance.',
    useCases: [
      'Adding a clean white frame around photos for posts and prints.',
      'Matching a picture to a brand colour.',
      'Creating simple framed product images.',
    ],
    tips: [
      'A thin border looks modern while a thick border feels like a photo print.',
      'Pick a border colour that appears in the picture for a balanced look.',
      'Remember that the border increases the final image dimensions.',
    ],
  },
  'grayscale-converter': {
    overview:
      'The Grayscale Converter turns colour pictures into black and white. Removing colour puts focus on shape, light and texture and gives photos a classic, timeless feel. It is also useful when you need a document or image prepared for black and white printing.',
    useCases: [
      'Creating artistic black and white photos.',
      'Preparing images for black and white printing.',
      'Reducing distraction in documents and screenshots.',
    ],
    tips: [
      'Photos with strong contrast usually look best in black and white.',
      'You can adjust brightness and contrast afterwards for more punch.',
      'Keep a colour copy of the original.',
    ],
  },
  'blur-image': {
    overview:
      'The Blur Image tool softens a picture with an adjustable blur strength. Blur can hide sensitive details such as faces, number plates or text, and it is also used to create soft backgrounds and artistic effects.',
    useCases: [
      'Hiding personal details before sharing a picture.',
      'Creating a soft background for text overlays.',
      'Applying a dreamy, out-of-focus look.',
    ],
    tips: [
      'Use a stronger blur if you are hiding sensitive information, so it cannot be read.',
      'For a background effect, blur a copy and place your sharp subject on top.',
      'Heavy blur greatly reduces file size too.',
    ],
  },
  'pixelate-image': {
    overview:
      'The Pixelate Image tool turns a picture into large visible blocks. It is a popular way to censor faces and private information, and it also produces retro pixel-art style effects.',
    useCases: [
      'Censoring faces, names and numbers in screenshots.',
      'Creating a retro or game-style look.',
      'Making artistic abstract versions of photos.',
    ],
    tips: [
      'Larger pixel blocks hide more detail.',
      'Pixelate only the part you need if you do not want to affect the entire picture.',
      'Save the result as PNG to keep the blocks crisp.',
    ],
  },
  'image-brightness': {
    overview:
      'The Image Brightness tool makes a picture lighter or darker. It rescues photos that were taken in dim light or are overexposed, and helps match the look of several pictures in a set.',
    useCases: [
      'Brightening dark indoor or evening photos.',
      'Reducing the glare in overexposed pictures.',
      'Giving a set of product photos a consistent look.',
    ],
    tips: [
      'Make small changes. Too much brightness washes out colour.',
      'Adjust contrast slightly after changing brightness.',
      'Check the result on both phone and computer screens.',
    ],
  },
  'image-contrast': {
    overview:
      'The Image Contrast tool increases or decreases the difference between light and dark areas. More contrast makes a picture look punchy and clear, while less contrast gives a softer, flatter look. It is especially useful for improving scanned documents and hazy photos.',
    useCases: [
      'Making faded or hazy photos look sharper.',
      'Improving the readability of scanned text.',
      'Creating a softer, muted look.',
    ],
    tips: [
      'Increase contrast gradually; too much loses detail in shadows and highlights.',
      'Combine with brightness for the best result.',
      'Use a higher contrast for documents to make text darker.',
    ],
  },
  'image-saturation': {
    overview:
      'The Image Saturation tool controls how vivid the colours in a picture are. Raise it to make colours pop, or lower it toward zero for a muted or black and white look. It is a quick way to fix dull photos or tone down colours that are too strong.',
    useCases: [
      'Making landscape and food photos look more vibrant.',
      'Toning down oversaturated pictures.',
      'Creating a faded, vintage appearance.',
    ],
    tips: [
      'Small increases look natural; large increases can make skin tones look unreal.',
      'Reduce saturation slightly for a professional, calm style.',
      'Compare with the original often while adjusting.',
    ],
  },
  'image-merger': {
    overview:
      'The Image Merger joins several pictures into one, either side by side or stacked vertically. This is useful for before and after comparisons, long screenshots and simple photo strips.',
    useCases: [
      'Creating before and after comparison pictures.',
      'Joining several screenshots into one long image.',
      'Making a simple photo strip for sharing.',
    ],
    tips: [
      'Use pictures with similar width when stacking vertically.',
      'Resize images first so they match in size.',
      'Pick the order carefully; it cannot be changed after export.',
    ],
  },
  'image-splitter': {
    overview:
      'The Image Splitter cuts one picture into equal rows and columns. It is commonly used to create grid posts for Instagram, split large images for printing and break big pictures into smaller parts.',
    useCases: [
      'Making a 3x3 or 3x1 grid for Instagram profiles.',
      'Splitting a large poster into printable sections.',
      'Cutting a sprite sheet into separate images.',
    ],
    tips: [
      'Choose a picture whose dimensions divide evenly into your grid.',
      'Download all pieces as a ZIP to keep the order.',
      'Post grid images in reverse order on social media so they appear correctly.',
    ],
  },
  'image-collage-maker': {
    overview:
      'The Image Collage Maker arranges several pictures into one layout. You can create simple grids for memories, product showcases and social media posts without installing any software.',
    useCases: [
      'Creating photo collages for birthdays, trips and events.',
      'Showing several product angles in one picture.',
      'Making a quick social media grid post.',
    ],
    tips: [
      'Choose pictures with a similar style or colour tone.',
      'Use fewer, larger pictures for a cleaner collage.',
      'Export in high quality if you plan to print it.',
    ],
  },
  'image-color-picker': {
    overview:
      'The Image Color Picker lets you click any spot on a picture and read its exact colour value in HEX, RGB and HSL. Designers and developers use it to copy colours from logos, photos and screenshots and reuse them in their own work.',
    useCases: [
      'Matching brand colours from a logo.',
      'Building a colour palette from a photograph.',
      'Copying a colour code for CSS or design software.',
    ],
    tips: [
      'Zoom in and click on a flat area, not on an edge, for a more accurate value.',
      'Photographs contain many shades, so sample a few places.',
      'Copy the HEX value for web work.',
    ],
  },
  'image-resolution-checker': {
    overview:
      'The Image Resolution Checker shows the width, height, total pixels and megapixels of a picture. Knowing the resolution tells you whether a picture is sharp enough for the screen or print size you have in mind.',
    useCases: [
      'Checking if a photo is large enough to print.',
      'Verifying that an image meets minimum size requirements.',
      'Comparing resolutions of different pictures.',
    ],
    tips: [
      'For good quality prints, aim for about 300 pixels per inch.',
      'A higher resolution is not always better for web use because it increases file size.',
      'Resize down for the web after checking.',
    ],
  },
  'image-aspect-ratio-calculator': {
    overview:
      'The Image Aspect Ratio Calculator finds the ratio between the width and height of a picture, such as 16:9 or 4:3. It also helps you work out new dimensions that keep the same ratio, so your picture is not distorted when resized.',
    useCases: [
      'Finding the ratio of a photo or video frame.',
      'Calculating a new height for a given width without stretching.',
      'Planning crops for different social media shapes.',
    ],
    tips: [
      'Common ratios: 1:1 square, 4:5 portrait, 16:9 widescreen.',
      'Always change width and height together to keep the ratio.',
      'Crop instead of stretching when a platform needs a different ratio.',
    ],
  },
  'image-metadata-viewer': {
    overview:
      'The Image Metadata Viewer reads the hidden information stored inside a picture, called EXIF data. It can show the camera model, date taken, exposure settings and sometimes GPS location. Viewing it helps you understand what a file reveals about where and how it was created.',
    useCases: [
      'Checking the date and camera used for a photo.',
      'Finding out if a picture contains location data.',
      'Reviewing technical settings such as ISO and aperture.',
    ],
    tips: [
      'Many pictures have no metadata because social apps remove it.',
      'Check for GPS data before sharing a photo publicly.',
      'Use the Metadata Remover if you want to clear it.',
    ],
  },
  'image-metadata-remover': {
    overview:
      'The Image Metadata Remover strips hidden EXIF information from your pictures, including camera details and GPS location. Removing metadata protects your privacy before you share photos online, and it can slightly reduce file size.',
    useCases: [
      'Removing GPS location before posting photos publicly.',
      'Cleaning pictures before sending them to strangers or marketplaces.',
      'Protecting your device and personal details.',
    ],
    tips: [
      'Use it on any photo taken at home or work before sharing.',
      'Run the Metadata Viewer afterwards to confirm the data is gone.',
      'The picture itself looks the same after cleaning.',
    ],
  },
  'image-watermark': {
    overview:
      'The Image Watermark tool places your own text or logo on top of pictures. A watermark helps protect your photos from being copied without credit and promotes your brand when your pictures are shared.',
    useCases: [
      'Protecting photography and design work.',
      'Adding a shop or brand name to product photos.',
      'Stamping a date or label on documents.',
    ],
    tips: [
      'Use medium opacity so the watermark is visible but does not spoil the picture.',
      'Tiled watermarks are harder to crop out than a single corner mark.',
      'Apply the same watermark to all pictures in a batch for consistency.',
    ],
  },
};
