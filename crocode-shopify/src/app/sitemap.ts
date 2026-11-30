import { MetadataRoute } from "next";
import { getProjectsSlug } from "@/lib/sanity/queries/projects";
import { fetchGROQ } from "@/lib/sanity/groq";
import { getServicesForDropdown } from "@/lib/sanity/queries/services";
import { getBlogArticleSlugs } from "@/lib/sanity/queries/blogArticles";

const baseUrl = "https://shopifywebdevelopmentservices.com";
type SlugDocument = { slug: { current: string } };

const staticRoutes = [
  "/",
  "/about-us",
  "/articles",
  "/contact",
  "/cookie-policy",
  "/faqs",
  "/our-work",
  "/privacy-policy",
  "/services",
  "/why-crocode",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [
    { data: projectsData, error: projectsError },
    { data: servicesData, error: servicesError },
    { data: blogArticlesData, error: blogArticlesError },
  ] = await Promise.all([
    fetchGROQ<{ allProjects: SlugDocument[] }>(getProjectsSlug(), { lang: "en" }),
    fetchGROQ<{ allServices: SlugDocument[]; allServiceCategories: SlugDocument[] }>(
      getServicesForDropdown("en"),
    ),
    fetchGROQ<SlugDocument[]>(getBlogArticleSlugs(), { lang: "en" }),
  ]);

  // Do not cache an incomplete sitemap when the CMS is temporarily unavailable.
  if (projectsError || servicesError || blogArticlesError || !projectsData || !servicesData || !blogArticlesData) {
    throw new Error("Unable to load sitemap documents");
  }

  const paths = [
    ...staticRoutes,
    "/blog",
    ...blogArticlesData
      .filter((document) => document?.slug?.current)
      .map((document) => `/blog/${document.slug.current}`),
    ...[...servicesData.allServices, ...servicesData.allServiceCategories]
      .filter((document) => document?.slug?.current)
      .map((document) => `/services/${document.slug.current}`),
    ...projectsData.allProjects
      .filter((document) => document?.slug?.current)
      .map((document) => `/our-work/${document.slug.current}`),
  ];

  return [...new Set(paths)].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
