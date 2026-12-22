import getMongoClient from "@/lib/mongodb";

export async function GET(_request, { params }) {
  const { slug } = await params;

  if (!process.env.MONGODB_URI) {
    return new Response("Link storage is not configured.", { status: 503 });
  }

  try {
    const client = await getMongoClient();
    const link = await client
      .db("bitlinks")
      .collection("url")
      .findOne({ shorturl: slug });

    if (!link) {
      return new Response("This short link was not found.", { status: 404 });
    }

    return Response.redirect(link.url, 307);
  } catch (error) {
    console.error("Failed to resolve short link:", error);
    return new Response("Could not resolve this short link.", { status: 500 });
  }
}
