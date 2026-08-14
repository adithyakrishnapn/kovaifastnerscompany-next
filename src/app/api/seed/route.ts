import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebaseAdminApp";
import { adminAuth } from "@/lib/firebaseAdminAuth";

const SEED_PRODUCTS = [
  // Special Fasteners
  {
    name: "Round Head Ball Screw",
    description: "High-precision ball screw with a round head design for smooth operations.",
    category: "Special Fasteners",
    imageUrl: "/img/final/3.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Square Head Ball Screw",
    description: "Ball screw featuring a square head for heavy-duty industrial fastening applications.",
    category: "Special Fasteners",
    imageUrl: "/img/final/5.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Round Head Ball Screw (Type B)",
    description: "Precision-engineered ball screw for heavy load transmissions.",
    category: "Special Fasteners",
    imageUrl: "/img/final/6.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Round Head Ball Screw (Type C)",
    description: "Ball screw with special round head configuration.",
    category: "Special Fasteners",
    imageUrl: "/img/final/7.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Round Head Ball Screw (Type D)",
    description: "Precision round head ball screw for specialized movement control.",
    category: "Special Fasteners",
    imageUrl: "/img/final/8.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Pins",
    description: "Industrial alignment pins for machinery assembly and structure joints.",
    category: "Special Fasteners",
    imageUrl: "/img/final/10.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Special Washer",
    description: "Custom load distribution washer made from high-strength stainless steel.",
    category: "Special Fasteners",
    imageUrl: "/img/final/17.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Special Washer (Type B)",
    description: "High-durability special washer for industrial vibration absorption.",
    category: "Special Fasteners",
    imageUrl: "/img/final/18.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Special Product (Type A)",
    description: "Custom machined fastening component made to client blueprints.",
    category: "Special Fasteners",
    imageUrl: "/img/final/19.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Special Product (Type B)",
    description: "Custom machined and engineered special product for structural assembly.",
    category: "Special Fasteners",
    imageUrl: "/img/final/20.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Special Product (Type C)",
    description: "High-spec custom manufactured metal fastner to unique project layouts.",
    category: "Special Fasteners",
    imageUrl: "/img/final/21.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Radius Head Screw",
    description: "Precision thread screw with radius head for smooth outer finishing.",
    category: "Special Fasteners",
    imageUrl: "/img/final/1.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Square Head Screw",
    description: "Square head drive screw for high torque applications.",
    category: "Special Fasteners",
    imageUrl: "/img/final/2.png",
    createdAt: new Date().toISOString(),
  },
  
  // Common Fasteners
  {
    name: "Radius Hex Head Screw",
    description: "Standard hexagonal head screw with custom radius corners.",
    category: "Common Fasteners",
    imageUrl: "/img/final/9.png",
    size: "5mm to 8mm",
    length: "25mm to 100mm",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Hex Flag Bolt",
    description: "Hex head flag bolt for electrical grounding and mechanical locks.",
    category: "Common Fasteners",
    imageUrl: "/img/final/11.png",
    size: "5mm to 8mm",
    length: "25mm to 100mm",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Pan Head Self Tapping Screw",
    description: "Self-tapping thread screw with a wide flat pan head.",
    category: "Common Fasteners",
    imageUrl: "/img/final/13.png",
    size: "3mm to 5mm",
    length: "10mm to 25mm",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Studs",
    description: "Full-threaded studs for high-strength pipeline flange connections.",
    category: "Common Fasteners",
    imageUrl: "/img/final/14.png",
    size: "5mm to 8mm",
    length: "upto 200mm",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Pan Head Screws",
    description: "General-purpose pan head machine screws.",
    category: "Common Fasteners",
    imageUrl: "/img/final/15.png",
    size: "3mm to 5mm",
    length: "10mm to 25mm",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Hex Bolt Half Threaded",
    description: "Hexagonal head bolt with unthreaded shank for shear load joints.",
    category: "Common Fasteners",
    imageUrl: "/img/final/16.png",
    size: "5mm to 8mm",
    length: "25mm to 100mm",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Standard Washer",
    description: "Standard load-distribution washer.",
    category: "Common Fasteners",
    imageUrl: "/img/final/17.png",
    createdAt: new Date().toISOString(),
  },
  {
    name: "Standard Washer (Type B)",
    description: "General industrial standard flat washer.",
    category: "Common Fasteners",
    imageUrl: "/img/final/18.png",
    createdAt: new Date().toISOString(),
  }
];

const SEED_GALLERY = [
  {
    imageUrl: "/img/1.jpg",
    caption: "Manufacturing Facility",
    createdAt: new Date().toISOString(),
  },
  {
    imageUrl: "/img/6.jpg",
    caption: "Heading Machinery",
    createdAt: new Date().toISOString(),
  },
  {
    imageUrl: "/img/3.jpg",
    caption: "Thread Rolling Station",
    createdAt: new Date().toISOString(),
  },
  {
    imageUrl: "/img/4.jpg",
    caption: "Finished Hex Bolts",
    createdAt: new Date().toISOString(),
  },
  {
    imageUrl: "/img/7.jpg",
    caption: "Quality Inspection Room",
    createdAt: new Date().toISOString(),
  },
];

const SEED_BLOGS = [
  {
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
    views: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
  },
  {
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
    views: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
  },
  {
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
    views: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
  }
];

// Helper function to verify admin user token
async function verifyAdmin(request: NextRequest): Promise<boolean> {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }
  if (!adminAuth) {
    return false;
  }
  const token = authHeader.substring(7);
  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    return !!decodedToken;
  } catch (error) {
    console.error("Token verification failed:", error);
    return false;
  }
}

export async function GET(request: NextRequest) {
  try {
    const isAuthorized = await verifyAdmin(request);
    if (!isAuthorized) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!adminDb) {
      return NextResponse.json({ exists: false });
    }

    const prodSnap = await adminDb.collection("products").limit(1).get();
    const galSnap = await adminDb.collection("gallery").limit(1).get();
    const blogSnap = await adminDb.collection("blogs").limit(1).get();

    const exists = !prodSnap.empty || !galSnap.empty || !blogSnap.empty;

    return NextResponse.json({ exists }, { status: 200 });
  } catch (error) {
    console.error("Checking collections error:", error);
    return NextResponse.json({ exists: false }, { status: 200 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const isAuthorized = await verifyAdmin(request);
    if (!isAuthorized) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!adminDb) {
      return NextResponse.json(
        { error: "Firebase Admin SDK not configured." },
        { status: 500 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const force = body.force === true;

    // Seed Products
    const productsCollection = adminDb.collection("products");
    
    if (force) {
      const currentProds = await productsCollection.get();
      const batch = adminDb.batch();
      currentProds.forEach((doc: any) => {
        batch.delete(doc.ref);
      });
      await batch.commit();
    }

    const productsSnap = await productsCollection.limit(1).get();
    let seededProductsCount = 0;
    if (productsSnap.empty || force) {
      for (const prod of SEED_PRODUCTS) {
        await productsCollection.add(prod);
        seededProductsCount++;
      }
    }

    // Seed Gallery
    const galleryCollection = adminDb.collection("gallery");

    if (force) {
      const currentGals = await galleryCollection.get();
      const batch = adminDb.batch();
      currentGals.forEach((doc: any) => {
        batch.delete(doc.ref);
      });
      await batch.commit();
    }

    const gallerySnap = await galleryCollection.limit(1).get();
    let seededGalleryCount = 0;
    if (gallerySnap.empty || force) {
      for (const gal of SEED_GALLERY) {
        await galleryCollection.add(gal);
        seededGalleryCount++;
      }
    }

    // Seed Blogs
    const blogsCollection = adminDb.collection("blogs");

    if (force) {
      const currentBlogs = await blogsCollection.get();
      const batch = adminDb.batch();
      currentBlogs.forEach((doc: any) => {
        batch.delete(doc.ref);
      });
      await batch.commit();
    }

    const blogsSnap = await blogsCollection.limit(1).get();
    let seededBlogsCount = 0;
    if (blogsSnap.empty || force) {
      for (const blog of SEED_BLOGS) {
        await blogsCollection.add(blog);
        seededBlogsCount++;
      }
    }

    return NextResponse.json(
      {
        message: "Database seeded successfully!",
        seededProductsCount,
        seededGalleryCount,
        seededBlogsCount,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Seeding database error:", error);
    return NextResponse.json(
      { error: "Failed to seed database. Check server logs." },
      { status: 500 }
    );
  }
}
