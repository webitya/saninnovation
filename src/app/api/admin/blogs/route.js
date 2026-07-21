import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { decryptSession } from "@/lib/auth";

async function verifyAuth(request) {
  const sessionCookie = request.cookies.get("admin_session");
  if (!sessionCookie) return false;
  const payload = decryptSession(sessionCookie.value);
  if (!payload || !payload.username || Date.now() > payload.exp) return false;
  return true;
}

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();
    const blogs = await db
      .collection("blogs")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const formattedBlogs = blogs.map(b => ({
      ...b,
      _id: b._id.toString(),
    }));

    return NextResponse.json({ success: true, blogs: formattedBlogs });
  } catch (error) {
    console.error("Blogs API GET error:", error);
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    if (!(await verifyAuth(request))) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await request.json();
    const { title, slug, metaTitle, metaDescription, excerpt, content, thumbnailUrl } = body;

    if (!title || !slug || !content) {
      return NextResponse.json({ error: "Missing required fields (title, slug, content)" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();

    const existingBlog = await db.collection("blogs").findOne({ slug });
    if (existingBlog) {
      return NextResponse.json({ error: "A blog with this URL slug already exists. Please choose a unique slug." }, { status: 409 });
    }

    const newBlog = {
      title,
      slug: slug.toLowerCase().replace(/[^a-z0-9-_]/g, "-"),
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || excerpt || "",
      excerpt: excerpt || "",
      content,
      thumbnailUrl: thumbnailUrl || "",
      createdAt: new Date(),
    };

    const result = await db.collection("blogs").insertOne(newBlog);

    return NextResponse.json({
      success: true,
      message: "Blog created successfully",
      blogId: result.insertedId,
    });
  } catch (error) {
    console.error("Blogs API POST error:", error);
    return NextResponse.json({ error: "Failed to create blog" }, { status: 500 });
  }
}
