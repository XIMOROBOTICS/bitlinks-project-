import { randomBytes } from "node:crypto";
import getMongoClient from "@/lib/mongodb";

const slugPattern = /^[a-z0-9_-]{3,30}$/;
let slugIndexPromise;

function isValidDestination(value) {
  if (typeof value !== "string") return false;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const destination = typeof body?.url === "string" ? body.url.trim() : "";
  const requestedSlug =
    typeof body?.slug === "string" ? body.slug.trim().toLowerCase() : "";

  if (!isValidDestination(destination)) {
    return Response.json(
      { error: "Enter a valid http or https URL." },
      { status: 400 },
    );
  }

  if (body?.slug != null && typeof body.slug !== "string") {
    return Response.json({ error: "Custom slug must be text." }, { status: 400 });
  }

  if (requestedSlug && !slugPattern.test(requestedSlug)) {
    return Response.json(
      { error: "Custom slugs must be 3–30 characters: a-z, 0-9, - or _." },
      { status: 400 },
    );
  }

  if (!process.env.MONGODB_URI) {
    return Response.json(
      { error: "Link storage is not configured. Set MONGODB_URI to enable shortening." },
      { status: 503 },
    );
  }

  try {
    const client = await getMongoClient();
    const collection = client.db("bitlinks").collection("url");
    if (!slugIndexPromise) {
      slugIndexPromise = collection
        .createIndex({ shorturl: 1 }, { unique: true })
        .catch((error) => {
          slugIndexPromise = undefined;
          throw error;
        });
    }
    await slugIndexPromise;

    for (let attempt = 0; attempt < 3; attempt += 1) {
      const slug = requestedSlug || randomBytes(5).toString("hex");

      try {
        await collection.insertOne({ url: destination, shorturl: slug });
        return Response.json({ slug }, { status: 201 });
      } catch (error) {
        if (error.code === 11000) {
          if (requestedSlug) {
            return Response.json({ error: "That custom slug is already in use." }, { status: 409 });
          }
          continue;
        }

        throw error;
      }
    }

    return Response.json(
      { error: "Could not generate a unique link. Please try again." },
      { status: 503 },
    );
  } catch (error) {
    console.error("Failed to create short link:", error);
    return Response.json({ error: "Could not save your link. Please try again later." }, { status: 500 });
  }
}
