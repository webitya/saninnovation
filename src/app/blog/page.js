import Link from "next/link";
import clientPromise from "@/lib/mongodb";
import { FaBookOpen, FaCalendarAlt, FaArrowRight } from "react-icons/fa";

export const metadata = {
  title: "Blog | San Innovation Digital Marketing",
  description:
    "Read the latest digital marketing insights, search optimization guides, and performance PPC strategies from our Ranchi team.",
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

    blogs = dbBlogs.map((b) => ({
      ...b,
      _id: b._id.toString(),
    }));
  } catch (error) {
    console.error("Failed to load blogs for list page:", error);
  }

  return (
    <div className="w-full bg-white">
      {/* 1. HEADER (#FFFFFF) */}
      <section className="w-full bg-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0A2E4D] tracking-tight">
            San Innovation <span className="text-[#1463B8]">Blog &amp; Insights</span>
          </h1>
          <p className="text-[16px] text-[#475569] max-w-2xl mx-auto leading-relaxed">
            Practical guides on Technical SEO, Google Ads, UGC creative strategy, and AI search visibility written by our Ranchi team.
          </p>
        </div>
      </section>

      {/* 2. ARTICLES GRID (#F7F9FC) */}
      <section className="w-full bg-[#F7F9FC] py-16 px-4 sm:px-6 lg:px-8 min-h-[55vh]">
        <div className="max-w-7xl mx-auto">
          {blogs.length === 0 ? (
            <div className="text-center py-16 bg-white border border-[#E2E8F0] rounded-lg max-w-xl mx-auto px-6 shadow-xs">
              <div className="w-12 h-12 bg-[#EEF5FC] text-[#1463B8] rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBookOpen size={18} />
              </div>
              <h2 className="text-lg font-bold text-[#0A2E4D] mb-2">
                No articles published yet
              </h2>
              <p className="text-[14px] text-[#64748B] mb-6">
                New marketing guides from our team are on the way. Meanwhile, explore our service roadmaps.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-[#F16336] hover:bg-[#D94E24] text-white px-6 py-2.5 rounded-md text-[14px] font-semibold transition-colors"
              >
                Explore Services <FaArrowRight size={11} />
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                    className="group rounded-lg border border-[#E2E8F0] bg-white overflow-hidden hover:border-[#1463B8] transition-colors flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="w-full aspect-video bg-[#EEF5FC] border-b border-[#E2E8F0] overflow-hidden flex items-center justify-center">
                        {blog.thumbnailUrl ? (
                          <img
                            src={blog.thumbnailUrl}
                            alt={blog.title}
                            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                          />
                        ) : (
                          <FaBookOpen size={24} className="text-[#1463B8]/50" />
                        )}
                      </div>

                      <div className="p-6 space-y-2.5">
                        <div className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#64748B]">
                          <FaCalendarAlt size={11} className="text-[#1463B8]" />
                          {formattedDate}
                        </div>

                        <h2 className="text-[17px] font-bold text-[#0A2E4D] group-hover:text-[#1463B8] transition-colors leading-snug line-clamp-2">
                          {blog.title}
                        </h2>

                        <p className="text-[14px] leading-relaxed text-[#475569] line-clamp-3">
                          {blog.excerpt || "Read the complete article from San Innovation."}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1463B8] group-hover:text-[#F16336] transition-colors">
                      Read Article <FaArrowRight size={10} />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
