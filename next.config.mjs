// Next.js config. next/image may load remote images only from this website's own CMS
// folders on Cloudinary (docs/cms/client-website.md → Images), never from all of
// res.cloudinary.com, and YouTube's video thumbnails. The site's own images live in public/.
// The old site's addresses that changed redirect to their page here.
// Server actions accept a larger body for the contact form's photos: the form is set aside in
// src/_unused/, and this goes when it is deleted.

// FILL: this website's CMS media folder (docs/site.md), given by the CMS.
const MEDIA_FOLDER = "media_folder";

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/blog/tag/:path*", destination: "/blog", permanent: true },
      {
        source: "/b2b-sales-coaching-for-enterprise-deals-that-arent-moving",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog/vm0l91bwbl0at80zhvjdryu75innj3",
        destination: "/blog/prove-ai-business-value-before-expansion",
        permanent: true,
      },
      {
        source: "/blog/were-interested-isnt-same-as-were-ready",
        destination: "/blog/were-interested-isnt-the-same-as-were-ready",
        permanent: true,
      },
    ];
  },
  experimental: {
    serverActions: {
      // The contact form sends up to 3 photos of at most 1 MB each to its server action, and the
      // default limit is 1 MB. 4 MB fits them plus the form's multipart overhead, and stays under
      // the 4.5 MB a Vercel function accepts (docs/cms/contact.md → Photos).
      bodySizeLimit: "4mb",
    },
  },
  images: {
    remotePatterns: [
      // Uploads from the CMS: production, then local testing.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: `/dzpne110u/image/upload/*/3dwd/${MEDIA_FOLDER}/**`,
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: `/dzpne110u/image/upload/*/3dwd-dev/${MEDIA_FOLDER}/**`,
      },
      // The videos' thumbnails (VideoPlayer.jsx).
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/*/*.jpg",
      },
    ],
  },
};

export default nextConfig;
