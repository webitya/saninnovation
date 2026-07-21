import Link from "next/link";
import clientPromise from "@/lib/mongodb";
import { FaBookOpen, FaCalendarAlt } from "react-icons/fa";

export const metadata = {
  title: "Blog | San Innovation Digital Marketing",
  description: "Read the latest digital marketing insights, search optimization guides, and performance PPC strategies.",
};

export default async function BlogListPage() {
  let blogs = [];
  try {
    const client = await clientPromise;
    const db = client.db();
    const dbBlogs = await db
      .collection("blogs")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    
    blogs = dbBlogs.map(b => ({
      ...b,
      _id: b._id.toString(),
    }));
  } catch (error) {
    console.error("Failed to load blogs for list page:", error);
  }

  return (
    <div className="w-full bg-[#fafafa] min-h-[85vh] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* ── Header ── */}
        <div className="pb-6 border-b border-gray-200 text-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight font-bold">
            San Innovation Blog <span className="text-gray-500 font-medium text-sm sm:text-base ml-1.5">(Insights & updates)</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl mx-auto leading-relaxed">
            Read expert marketing articles, technical search engine optimization guides, and high-performance lead generation campaigns.
          </p>
        </div>

        {/* ── Blogs Grid (4 Columns for large screens) ── */}
        {blogs.length === 0 ? (
          <div className="text-center py-16 bg-white border border-gray-200 rounded-sm shadow-sm">
            <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-sm flex items-center justify-center mx-auto mb-4">
              <FaBookOpen size={16} className="text-blue-600" />
            </div>
            <h3 className="text-sm font-bold text-gray-900 mb-1">No articles published yet</h3>
            <p className="text-[11px] text-gray-500">Check back later or visit the admin portal to publish content.</p>
          </div>
        ) : (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {blogs.map((blog) => {
              const formattedDate = blog.createdAt
                ? new Date(blog.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : "Recent";

              return (
                <Link
                  key={blog.slug}
                  href={`/blog/${blog.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-sm border border-gray-200 bg-white overflow-hidden hover:border-blue-500/30 hover:shadow-md shadow-sm transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Thumbnail Image */}
                    <div className="w-full aspect-video bg-gray-50 border-b border-gray-100 relative overflow-hidden flex items-center justify-center shrink-0">
                      {blog.thumbnailUrl ? (
                        <img
                          src={blog.thumbnailUrl}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="text-gray-300">
                          <FaBookOpen size={24} />
                        </div>
                      )}
                    </div>

                    <div className="p-4 space-y-2">
                      {/* Meta info */}
                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                        <FaCalendarAlt size={9} className="text-blue-500" />
                        {formattedDate}
                      </div>

                      {/* Title */}
                      <h2 className="text-xs sm:text-[13px] font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2">
                        {blog.title}
                      </h2>

                      {/* Excerpt */}
                      <p className="text-[11px] leading-relaxed text-gray-500 line-clamp-3">
                        {blog.excerpt || "No description provided for this article."}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1.5 flex items-center justify-between text-[10px]">
                    <span className="text-blue-600 font-bold uppercase tracking-wider group-hover:underline">
                      Read Article
                    </span>
                  </div>
                </Link>
              );
            })}
          </section>
        )}

      </div>
    </div>
  );
}
