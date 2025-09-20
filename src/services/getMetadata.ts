import client from "@/sanity/sanityClient";

export const getMetaData = async (slug: string) => {
  const data = await client.fetch(
    `*[_type=="${slug}"][0]{ seo{title,description,keywords,ogImage} }`
  );
  return data;
};

export const getMetaDataSingleWork = async (query: string) => {
  const data = await client.fetch(
    `*[_type=="project" && slug.current == "${query}"][0]{ seo{title,description,keywords,ogImage} }`
  );
  return data;
};
