export const getAllCountriesQuery = `*[_type == "country"] | order(name asc) {
  _id,
  name,
  "slug": slug.current,
  overview,
  options,
  livingCost,
  tuitionFees,
  language
}`;

export const getCountryBySlugQuery = `*[_type == "country" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  overview,
  options,
  officialLinks[]{title, url},
  livingCost,
  tuitionFees,
  language
}`;

export const getProgramsByCountryQuery = `*[_type == "program" && country._ref == $countryId] | order(name asc) {
  _id,
  name,
  "slug": slug.current,
  requirements{
    diploma,
    language,
    budget
  },
  pros,
  cons,
  officialLinks[]{title, url}
}`;
