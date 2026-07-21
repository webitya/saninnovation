import Link from "next/link";
import { notFound } from "next/navigation";
import clientPromise from "@/lib/mongodb";
import { FaCalendarAlt, FaArrowLeft, FaBookOpen } from "react-icons/fa";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const client = await clientPromise;
    const db = client.db();
    const blog = await db.collection("blogs").findOne({ slug: slug.toLowerCase() });

    if (!blog) {
      return {
        title: "Article Not Found | San Innovation",
      };
    }

    return {
      title: `${blog.metaTitle || blog.title} | San Innovation`,
      description: blog.metaDescription || blog.excerpt || "",
    };
  } catch (error) {
    console.error("Metadata generation error:", error);
    return {
      title: "Blog | San Innovation",
    };
  }
}

export default async function BlogDetailsPage({ params }) {
  const { slug } = await params;
  let blog = null;

  try {
    const client = await clientPromise;
    const db = client.db();
    blog = await db.collection("blogs").findOne({ slug: slug.toLowerCase() });
  } catch (error) {
    console.error("Error fetching blog details:", error);
  }

  if (!blog) {
    notFound();
  }

  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Recent";

  return (
    <div className="w-full bg-[#fafafa] min-h-[85vh] px-4 sm:px-6 lg:px-8 py-12">
      <article className="max-w-3xl mx-auto space-y-8 bg-white border border-gray-200 rounded-sm p-6 sm:p-8 shadow-sm">
        
        {/* Back Link */}
        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-blue-600 transition-colors"
          >
            <FaArrowLeft size={10} /> Back to Articles
          </Link>
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            <FaCalendarAlt size={10} className="text-blue-500" />
            {formattedDate}
          </div>
        </div>

        {/* Title and Excerpt */}
        <div className="space-y-3">
          <h1 className="text-xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
            {blog.title}
          </h1>
          {blog.excerpt && (
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed border-l-2 border-blue-600 pl-4 py-0.5">
              {blog.excerpt}
            </p>
          )}
        </div>

        {/* Thumbnail Image */}
        {blog.thumbnailUrl && (
          <div className="w-full aspect-video rounded-sm overflow-hidden border border-gray-150 bg-gray-50 flex items-center justify-center">
            <img
              src={blog.thumbnailUrl}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* HTML Content (With custom inline resets for WYSIWYG tags) */}
        <div 
          className="text-xs sm:text-[13px] leading-relaxed text-gray-800 space-y-4 pt-4 border-t border-gray-100
            [&_h1]:text-base [&_h1]:font-bold [&_h1]:text-gray-900 [&_h1]:mt-6 [&_h1]:mb-2 [&_h1]:pb-1 [&_h1]:border-b [&_h1]:border-gray-100
            [&_h2]:text-sm [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:mt-5 [&_h2]:mb-2
            [&_p]:mb-4 [&_p]:leading-relaxed
            [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ul]:space-y-1
            [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4 [&_ol]:space-y-1
            [&_a]:text-blue-600 [&_a]:font-semibold [&_a]:hover:underline
            [&_iframe]:w-full [&_iframe]:aspect-video [&_iframe]:rounded-sm [&_iframe]:border-0 [&_iframe]:my-6 [&_iframe]:shadow-sm
            [&_strong]:font-extrabold [&_strong]:text-gray-900
            [&_em]:italic [&_em]:text-gray-700
          "
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* Share / Footer */}
        <div className="border-t border-gray-100 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center">
              <FaBookOpen size={12} className="text-blue-600" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-900 uppercase">San Innovation Agency</p>
              <p className="text-[9px] text-gray-400">Ranchi, Jharkhand</p>
            </div>
          </div>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 text-xs transition-all shadow-sm hover:shadow-md"
          >
            Get in touch
          </Link>
        </div>

      </article>
    </div>
  );
}
