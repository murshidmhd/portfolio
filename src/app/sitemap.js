export default function sitemap() {
  // Using a placeholder domain for now. Ensure you change this to your actual
  // domain once deployed, e.g., 'https://murshid.dev'
  const baseUrl = "https://murshid.dev";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
