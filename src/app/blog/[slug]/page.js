import Link from "next/link";
import { notFound } from "next/navigation";
import clientPromise from "@/lib/mongodb";
import { FaCalendarAlt, FaArrowLeft, FaArrowRight, FaBookOpen } from "react-icons/fa";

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
    <div className="w-full bg-[#F7F9FC] min-h-[85vh] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <article className="max-w-3xl mx-auto bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-10 shadow-xs space-y-8">
        {/* Top Navigation Row */}
        <div className="flex flex-wrap justify-between items-center gap-3 border-b border-[#E2E8F0] pb-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#475569] hover:text-[#1463B8] transition-colors"
          >
            <FaArrowLeft size={11} /> Back to All Articles
          </Link>
          <div className="flex items-center gap-1.5 text-[13px] font-medium text-[#64748B]">
            <FaCalendarAlt size={11} className="text-[#1463B8]" />
            {formattedDate}
          </div>
        </div>

        {/* Title and Excerpt */}
        <header className="space-y-4">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0A2E4D] leading-[1.15] tracking-tight">
            {blog.title}
          </h1>
          {blog.excerpt && (
            <p className="text-[15.5px] text-[#475569] leading-relaxed border-l-2 border-[#F16336] pl-4 py-0.5">
              {blog.excerpt}
            </p>
          )}
        </header>

        {/* Thumbnail Image */}
        {blog.thumbnailUrl && (
          <div className="w-full aspect-video rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#F7F9FC]">
            <img
              src={blog.thumbnailUrl}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* HTML Content */}
        <div
          className="text-[15px] leading-[1.75] text-[#334155] space-y-4 pt-4 border-t border-[#E2E8F0]
            [&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:text-[#0A2E4D] [&_h1]:mt-8 [&_h1]:mb-3
            [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0A2E4D] [&_h2]:mt-7 [&_h2]:mb-2.5
            [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#0A2E4D] [&_h3]:mt-5 [&_h3]:mb-2
            [&_p]:mb-4
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-1.5
            [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:space-y-1.5
            [&_a]:text-[#1463B8] [&_a]:font-semibold [&_a]:hover:underline
            [&_iframe]:w-full [&_iframe]:aspect-video [&_iframe]:rounded-lg [&_iframe]:border-0 [&_iframe]:my-6
            [&_strong]:font-bold [&_strong]:text-[#0A2E4D]
            [&_em]:italic [&_em]:text-[#475569]
          "
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* Author & CTA Footer */}
        <div className="border-t border-[#E2E8F0] pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center">
              <FaBookOpen size={15} />
            </div>
            <div>
              <p className="text-[14px] font-bold text-[#0A2E4D]">
                San Innovation Editorial Team
              </p>
              <p className="text-[12.5px] text-[#64748B]">Ranchi, Jharkhand</p>
            </div>
          </div>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold py-2.5 px-5 text-[14px] transition-colors"
          >
            Book a Strategy Call <FaArrowRight size={11} />
          </Link>
        </div>
      </article>
    </div>
  );
}
