import { createClient, SanityClient } from "next-sanity";

//This is the client that is used to fetch data from Sanity
const client: SanityClient = createClient({
  projectId: process.env.SANITY_PROJECT_ID as string,
  dataset: process.env.SANITY_DATASET as string,
  useCdn: false,
});

export default client;
