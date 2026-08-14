import { adminDb } from "./firebaseAdminApp";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  coverImage?: string;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

const MOCK_BLOGS: BlogPost[] = [
  {
    id: "mock-1",
    title: "Understanding Fastener Grades and Specifications",
    slug: "understanding-fastener-grades-and-specifications",
    excerpt: "A comprehensive guide to industrial fastener grades, markings, and material specifications for heavy-duty applications.",
    content: `<p>When it comes to industrial applications, choosing the right fastener grade is critical to ensuring structural integrity and safety. Fasteners are classified into various grades based on their material composition, manufacturing process, and mechanical properties, such as tensile strength and proof load.</p>
    
    <h3>What are Fastener Grades?</h3>
    <p>Fastener grades indicate the strength and suitability of a bolt, screw, or rivet for specific loads and environments. For example, in the SAE (Society of Automotive Engineers) system, grade markings on the bolt head represent its strength scale. A Grade 8 bolt has higher tensile strength than a Grade 5 bolt.</p>
    
    <h3>Key Classifications</h3>
    <ul>
      <li><strong>ASTM Grades:</strong> Commonly used in structural engineering and piping. Popular grades include ASTM A325 and A490 for high-strength structural bolts.</li>
      <li><strong>ISO Metric Grades:</strong> Indicated by property classes like 8.8, 10.9, and 12.9. The first number represents one-hundredth of the nominal tensile strength in MPa, and the second represents the ratio of yield strength to tensile strength.</li>
      <li><strong>Stainless Steel:</strong> Corrosion-resistant grades like A2 (304) and A4 (316) are vital for marine and chemical processing environments.</li>
    </ul>
    
    <h3>Choosing the Right Grade</h3>
    <p>Using a low-strength bolt in a high-stress application can lead to catastrophic joint failure. Conversely, using an over-specified high-strength bolt might be cost-inefficient. Designers must calculate shear stress, tensile load, vibration, and thermal conditions before selecting the appropriate grade.</p>`,
    category: "Technical Guide",
    author: "Kovai Fastners Technical Team",
    coverImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=600&auto=format&fit=crop",
    status: "published",
    createdAt: "2026-07-28T09:00:00.000Z",
    updatedAt: "2026-07-28T09:00:00.000Z",
    publishedAt: "2026-07-28T09:00:00.000Z",
  },
  {
    id: "mock-2",
    title: "The Advantages of Cold Forging in Fastener Manufacturing",
    slug: "advantages-of-cold-forging-fastener-manufacturing",
    excerpt: "Discover why cold forging is the preferred method for manufacturing high-precision industrial bolts, rivets, and custom screws.",
    content: `<p>Cold forging is a high-efficiency manufacturing process where metal is shaped at room temperature using localized compressive forces. This technique is widely utilized in the production of high-volume, high-precision fasteners like screws, rivets, and bolts.</p>
    
    <h3>Why Choose Cold Forging?</h3>
    <p>Unlike hot forging or machining, cold forging modifies the metallurgical structure of the metal, aligning the grain flow with the shape of the part. This results in superior mechanical properties, including increased yield strength and fatigue resistance.</p>
    
    <h3>Key Benefits</h3>
    <ul>
      <li><strong>Grain Structure Improvement:</strong> Cold working increases the hardness and tensile strength of the fastener, making it more durable under stress.</li>
      <li><strong>Material Efficiency:</strong> Machining can waste up to 60% of raw material in shavings. Cold forging is a near-net-shape process, yielding near 0% material waste.</li>
      <li><strong>Dimensional Accuracy:</strong> Modern cold header machinery holds extremely tight tolerances, ensuring high consistency across millions of parts.</li>
      <li><strong>High Production Speed:</strong> Automated multi-station cold headers can produce hundreds of parts per minute, lowering per-unit costs.</li>
    </ul>
    
    <h3>Applications</h3>
    <p>Cold-forged fasteners are the backbone of the automotive, aerospace, and electronics industries, where safety, reliability, and precision are non-negotiable.</p>`,
    category: "Manufacturing",
    author: "Kovai Fastners Team",
    coverImage: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600&auto=format&fit=crop",
    status: "published",
    createdAt: "2026-07-15T10:30:00.000Z",
    updatedAt: "2026-07-15T10:30:00.000Z",
    publishedAt: "2026-07-15T10:30:00.000Z",
  },
  {
    id: "mock-3",
    title: "Preventing Thread Galling in Stainless Steel Fasteners",
    slug: "preventing-thread-galling-stainless-steel-fasteners",
    excerpt: "Learn what causes thread galling (cold welding) in stainless steel bolts and nuts and how you can prevent it during installation.",
    content: `<p>Thread galling, also known as cold welding, is a severe form of adhesive wear that occurs during the installation of fasteners. It is particularly common in metals that generate a self-protecting oxide surface film, such as stainless steel, titanium, and aluminum.</p>
    
    <h3>What is Thread Galling?</h3>
    <p>During bolt tightening, pressure and friction build up between the mating threads. If the protective oxide coating is scraped off, the high points of the metal threads rub directly against each other. Under extreme pressure, the threads shear and weld together, locking the fastener in place. Once galled, the bolt usually cannot be loosened or tightened without breaking.</p>
    
    <h3>How to Prevent Galling</h3>
    <ol>
      <li><strong>Lube the Threads:</strong> Applying an anti-seize lubricant (like nickel- or copper-based compounds) is the most effective prevention. It minimizes friction and acts as a barrier.</li>
      <li><strong>Slow Down Installation:</strong> High installation speeds generate heat, which increases the likelihood of galling. Avoid using impact wrenches; install stainless fasteners manually or at slow RPMs.</li>
      <li><strong>Avoid Pulling Joints:</strong> Do not use the bolt to pull components together. Align parts first, then tighten.</li>
      <li><strong>Use Different Alloy Grades:</strong> Mating a Grade 304 nut with a Grade 316 bolt can reduce galling because different alloys have slightly different hardness and crystalline structures.</li>
    </ol>
    
    <h3>Summary</h3>
    <p>While stainless steel fasteners offer excellent corrosion resistance, they require careful handling. By applying lubricants and slowing down assembly speeds, industrial operations can prevent costly downtime caused by galled fasteners.</p>`,
    category: "Technical Guide",
    author: "Kovai Fastners Quality Department",
    coverImage: "https://images.unsplash.com/photo-1537462715879-360eeb61a0bc?q=80&w=600&auto=format&fit=crop",
    status: "published",
    createdAt: "2026-07-02T14:15:00.000Z",
    updatedAt: "2026-07-02T14:15:00.000Z",
    publishedAt: "2026-07-02T14:15:00.000Z",
  }
];

function toIsoString(value: unknown, fallback: string): string {
  if (typeof value === "string" && value.trim()) {
    return value;
  }

  if (value && typeof value === "object") {
    const timestamp = value as {
      toDate?: () => Date;
      seconds?: number;
      nanoseconds?: number;
    };

    if (typeof timestamp.toDate === "function") {
      return timestamp.toDate().toISOString();
    }

    if (typeof timestamp.seconds === "number") {
      return new Date(timestamp.seconds * 1000).toISOString();
    }
  }

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }

  return fallback;
}

function normalizeBlogPost(data: Partial<BlogPost> & { id: string }): BlogPost {
  const now = new Date().toISOString();

  return {
    id: data.id,
    title: typeof data.title === "string" && data.title.trim() ? data.title : "Untitled post",
    slug: typeof data.slug === "string" && data.slug.trim() ? data.slug : data.id,
    excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
    content: typeof data.content === "string" ? data.content : "",
    category: typeof data.category === "string" && data.category.trim() ? data.category : "General",
    author: typeof data.author === "string" && data.author.trim() ? data.author : "Kovai Fastners Team",
    coverImage: typeof data.coverImage === "string" && data.coverImage.trim() ? data.coverImage : undefined,
    status: data.status === "published" ? "published" : "draft",
    createdAt: toIsoString(data.createdAt, now),
    updatedAt: toIsoString(data.updatedAt, now),
    publishedAt: data.publishedAt ? toIsoString(data.publishedAt, now) : undefined,
  };
}

function normalizeMockBlogs(blogs: BlogPost[]): BlogPost[] {
  return blogs.map((blog) => normalizeBlogPost(blog));
}

export async function getBlogs(): Promise<BlogPost[]> {
  if (!adminDb) {
    console.log("Using mock blogs (Firebase Admin SDK not initialized)");
    return normalizeMockBlogs(MOCK_BLOGS);
  }

  try {
    const blogsSnap = await adminDb
      .collection("blogs")
      .get();

    if (blogsSnap.empty) {
      return normalizeMockBlogs(MOCK_BLOGS);
    }

    const blogs: BlogPost[] = [];
    blogsSnap.forEach((doc: any) => {
      blogs.push({
        id: doc.id,
        ...doc.data(),
      } as BlogPost);
    });

    // Filter published posts and sort by createdAt descending in memory
    return blogs
      .map((blog) => normalizeBlogPost(blog))
      .filter((blog) => blog.status === "published")
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (error) {
    console.error("Error fetching blogs from Firestore:", error);
    return normalizeMockBlogs(MOCK_BLOGS);
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  if (!adminDb) {
    const mock = MOCK_BLOGS.find((b) => b.slug === slug);
    return mock ? normalizeBlogPost(mock) : null;
  }

  try {
    const blogsSnap = await adminDb
      .collection("blogs")
      .where("slug", "==", slug)
      .limit(1)
      .get();

    if (blogsSnap.empty) {
      const mock = MOCK_BLOGS.find((b) => b.slug === slug);
      return mock ? normalizeBlogPost(mock) : null;
    }

    let blog: BlogPost | null = null;
    blogsSnap.forEach((doc: any) => {
      blog = {
        id: doc.id,
        ...doc.data(),
      } as BlogPost;
    });

    return blog ? normalizeBlogPost(blog) : null;
  } catch (error) {
    console.error(`Error fetching blog by slug ${slug}:`, error);
    const mock = MOCK_BLOGS.find((b) => b.slug === slug);
    return mock ? normalizeBlogPost(mock) : null;
  }
}
