import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';
import path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Send legacy Polish paths that may still be indexed on the English domain to
  // their English canonical equivalents in a single permanent redirect.
  // Disabling Next's trailing-slash normalization avoids an extra 308 hop.
  skipTrailingSlashRedirect: true,
  async redirects() {
    const permanent = true;

    return [
      { source: "/o-nas", destination: "/about-us", permanent },
      { source: "/artykuly", destination: "/articles", permanent },
      { source: "/kontakt", destination: "/contact", permanent },
      { source: "/polityka-cookies", destination: "/cookie-policy", permanent },
      { source: "/pytania-i-odpowiedzi", destination: "/faqs", permanent },
      { source: "/nasze-realizacje", destination: "/our-work", permanent },
      { source: "/polityka-prywatnosci", destination: "/privacy-policy", permanent },
      { source: "/uslugi", destination: "/services", permanent },
      { source: "/dlaczego-crocode", destination: "/why-crocode", permanent },

      { source: "/uslugi/marketing-shopify", destination: "/services/shopify-marketing", permanent },
      { source: "/uslugi/integracje-shopify", destination: "/services/shopify-integrations", permanent },
      { source: "/uslugi/tworzenie-sklepow-shopify-na-miare", destination: "/services/custom-shopify-development-services", permanent },
      { source: "/uslugi/migracja-do-shopify", destination: "/services/migration-to-shopify", permanent },
      { source: "/uslugi/migracja-z-shopware-do-shopify", destination: "/services/shopware-to-shopify-migration", permanent },
      { source: "/uslugi/integracje-shopify-z-erp", destination: "/services/shopify-erp-integrations", permanent },
      { source: "/uslugi/optymalizacja-konwersji-shopify", destination: "/services/shopify-conversion-rate-optimization", permanent },
      { source: "/uslugi/sklepy-headless-shopify", destination: "/services/shopify-headless-e-commerce", permanent },
      { source: "/uslugi/migracja-z-bigcommerce-do-shopify", destination: "/services/bigcommerce-to-shopify-migration", permanent },
      { source: "/uslugi/tworzenie-motywow-shopify", destination: "/services/shopify-theme-development", permanent },
      { source: "/uslugi/tworzenie-sklepow-shopify-plus", destination: "/services/shopify-plus-development", permanent },
      { source: "/uslugi/migracja-z-woocommerce-do-shopify", destination: "/services/woocommerce-to-shopify-migration", permanent },
      { source: "/uslugi/migracja-z-wordpress-do-shopify", destination: "/services/wordpress-to-shopify-migration", permanent },
      { source: "/uslugi/optymalizacja-szybkosci-shopify", destination: "/services/shopify-speed-optimization", permanent },
      { source: "/uslugi/integracje-shopify-z-kurierami", destination: "/services/dhl-dpd-ups-tnt-gls-fedex", permanent },
      { source: "/uslugi/integracje-shopify-z-crm", destination: "/services/shopify-crm-integrations", permanent },
      { source: "/uslugi/opieka-techniczna-nad-sklepem-shopify", destination: "/services/shopify-site-maintenance", permanent },
      { source: "/uslugi/projektowanie-sklepow-shopify", destination: "/services/shopify-design-services", permanent },
      { source: "/uslugi/integracje-shopify-z-pim", destination: "/services/shopify-pim-integrations", permanent },
      { source: "/uslugi/integracja-shopify-z-amazon", destination: "/services/shopify-amazon-integration", permanent },
      { source: "/uslugi/migracja-z-magento-do-shopify", destination: "/services/magento-to-shopify-migration", permanent },
      { source: "/uslugi/doradztwo-shopify", destination: "/services/shopify-consulting-services", permanent },
      { source: "/uslugi/seo-shopify", destination: "/services/shopify-seo-services", permanent },
      { source: "/uslugi/tworzenie-aplikacji-shopify", destination: "/services/shopify-app-development", permanent },

      { source: "/blog/import-bloga-wordpress-do-shopify", destination: "/blog/import-wordpress-blog-to-shopify", permanent },
      { source: "/blog/migracja-z-magento-do-shopify", destination: "/blog/magento-to-shopify-migration", permanent },
      { source: "/blog/migracja-z-woocommerce-do-shopify", destination: "/blog/woocommerce-to-shopify-migration", permanent },
      { source: "/blog/migracja-z-wordpress-do-shopify", destination: "/blog/wordpress-to-shopify-migration-guide", permanent },

      // Polish and English project slugs are identical; preserve every segment
      // so all current and future Polish project URLs remain covered.
      { source: "/nasze-realizacje/:path+", destination: "/our-work/:path+", permanent },
    ];
  },
  images: {
    formats: ['image/webp', 'image/avif'],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles/scss')],
    additionalData: `
      @use "@/styles/_mixins" as *;
      @use "@/styles/_functions" as *;
    `,
  },
  webpack(config) {
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
    };
    return config;
  },
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
