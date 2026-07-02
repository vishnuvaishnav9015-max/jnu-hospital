import { DEPARTMENTS, DOCTORS, TREATMENTS, BLOGS } from "@/lib/data";

export default function sitemap() {
  const base = "https://www.jnuhospital.in";

  const staticRoutes = [
    "",
    "/about",
    "/doctors",
    "/departments",
    "/treatments",
    "/health-packages",
    "/patient-care",
    "/international-patients",
    "/emergency",
    "/gallery",
    "/careers",
    "/blog",
    "/contact",
    "/book-appointment",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const dynamicRoutes = [
    ...DEPARTMENTS.map((d) => `/departments/${d.slug}`),
    ...DOCTORS.map((d) => `/doctors/${d.slug}`),
    ...TREATMENTS.map((t) => `/treatments/${t.slug}`),
    ...BLOGS.map((b) => `/blog/${b.slug}`),
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
