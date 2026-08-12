import clientPromise from "@/lib/mongodb"

export async function POST(request) {

    const body = request.json()
    const client = await clientPromise;
    const db = client.db("bitlinks")
    const collection = db.collection("url")

    //check if the short url exist 
    const result = await collection.insertOne({
        url: body.url,
        shorturl:body.shortur1
    })

return Response.json({ success: true, error: false, message: 'URL Generated successfully' })
}