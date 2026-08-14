import { adminDb } from "./firebaseAdminApp";
import { db as clientDb } from "./firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

export interface DbProduct {
  id: string;
  name: string;
  description: string;
  category: string;
  imageUrl: string;
  size?: string;
  length?: string;
  price?: number;
  createdAt: string;
}

const DEFAULT_PRODUCTS: DbProduct[] = [
  // Special Fasteners
  {
    id: "sp-1",
    name: "Round Head Ball Screw",
    description: "High-precision ball screw with a round head design for smooth operations.",
    category: "Special Fasteners",
    imageUrl: "/img/final/3.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-2",
    name: "Square Head Ball Screw",
    description: "Ball screw featuring a square head for heavy-duty industrial fastening applications.",
    category: "Special Fasteners",
    imageUrl: "/img/final/5.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-3",
    name: "Round Head Ball Screw (Type B)",
    description: "Precision-engineered ball screw for heavy load transmissions.",
    category: "Special Fasteners",
    imageUrl: "/img/final/6.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-4",
    name: "Round Head Ball Screw (Type C)",
    description: "Ball screw with special round head configuration.",
    category: "Special Fasteners",
    imageUrl: "/img/final/7.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-5",
    name: "Round Head Ball Screw (Type D)",
    description: "Precision round head ball screw for specialized movement control.",
    category: "Special Fasteners",
    imageUrl: "/img/final/8.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-6",
    name: "Pins",
    description: "Industrial alignment pins for machinery assembly and structure joints.",
    category: "Special Fasteners",
    imageUrl: "/img/final/10.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-7",
    name: "Special Washer",
    description: "Custom load distribution washer made from high-strength stainless steel.",
    category: "Special Fasteners",
    imageUrl: "/img/final/17.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-8",
    name: "Special Washer (Type B)",
    description: "High-durability special washer for industrial vibration absorption.",
    category: "Special Fasteners",
    imageUrl: "/img/final/18.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-9",
    name: "Special Product (Type A)",
    description: "Custom machined fastening component made to client blueprints.",
    category: "Special Fasteners",
    imageUrl: "/img/final/19.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-10",
    name: "Special Product (Type B)",
    description: "Custom machined and engineered special product for structural assembly.",
    category: "Special Fasteners",
    imageUrl: "/img/final/20.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-11",
    name: "Special Product (Type C)",
    description: "High-spec custom manufactured metal fastner to unique project layouts.",
    category: "Special Fasteners",
    imageUrl: "/img/final/21.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-12",
    name: "Radius Head Screw",
    description: "Precision thread screw with radius head for smooth outer finishing.",
    category: "Special Fasteners",
    imageUrl: "/img/final/1.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sp-13",
    name: "Square Head Screw",
    description: "Square head drive screw for high torque applications.",
    category: "Special Fasteners",
    imageUrl: "/img/final/2.png",
    createdAt: new Date().toISOString(),
  },
  
  // Common Fasteners
  {
    id: "com-1",
    name: "Radius Hex Head Screw",
    description: "Standard hexagonal head screw with custom radius corners.",
    category: "Common Fasteners",
    imageUrl: "/img/final/9.png",
    size: "5mm to 8mm",
    length: "25mm to 100mm",
    createdAt: new Date().toISOString(),
  },
  {
    id: "com-2",
    name: "Hex Flag Bolt",
    description: "Hex head flag bolt for electrical grounding and mechanical locks.",
    category: "Common Fasteners",
    imageUrl: "/img/final/11.png",
    size: "5mm to 8mm",
    length: "25mm to 100mm",
    createdAt: new Date().toISOString(),
  },
  {
    id: "com-3",
    name: "Pan Head Self Tapping Screw",
    description: "Self-tapping thread screw with a wide flat pan head.",
    category: "Common Fasteners",
    imageUrl: "/img/final/13.png",
    size: "3mm to 5mm",
    length: "10mm to 25mm",
    createdAt: new Date().toISOString(),
  },
  {
    id: "com-4",
    name: "Studs",
    description: "Full-threaded studs for high-strength pipeline flange connections.",
    category: "Common Fasteners",
    imageUrl: "/img/final/14.png",
    size: "5mm to 8mm",
    length: "upto 200mm",
    createdAt: new Date().toISOString(),
  },
  {
    id: "com-5",
    name: "Pan Head Screws",
    description: "General-purpose pan head machine screws.",
    category: "Common Fasteners",
    imageUrl: "/img/final/15.png",
    size: "3mm to 5mm",
    length: "10mm to 25mm",
    createdAt: new Date().toISOString(),
  },
  {
    id: "com-6",
    name: "Hex Bolt Half Threaded",
    description: "Hexagonal head bolt with unthreaded shank for shear load joints.",
    category: "Common Fasteners",
    imageUrl: "/img/final/16.png",
    size: "5mm to 8mm",
    length: "25mm to 100mm",
    createdAt: new Date().toISOString(),
  },
  {
    id: "com-7",
    name: "Standard Washer",
    description: "Standard load-distribution washer.",
    category: "Common Fasteners",
    imageUrl: "/img/final/17.png",
    createdAt: new Date().toISOString(),
  },
  {
    id: "com-8",
    name: "Standard Washer (Type B)",
    description: "General industrial standard flat washer.",
    category: "Common Fasteners",
    imageUrl: "/img/final/18.png",
    createdAt: new Date().toISOString(),
  }
];

export async function getProducts(): Promise<DbProduct[]> {
  if (!adminDb) {
    try {
      const productsSnap = await getDocs(
        query(collection(clientDb, "products"), orderBy("createdAt", "desc"))
      );

      if (productsSnap.empty) {
        return DEFAULT_PRODUCTS;
      }

      const items: DbProduct[] = [];
      productsSnap.forEach((doc: any) => {
        const data = doc.data();
        items.push({
          id: doc.id,
          name: data.name || "",
          description: data.description || "",
          category: data.category || "General",
          imageUrl: data.imageUrl || data.img || "/img/final/1.png",
          size: data.size || "",
          length: data.length || "",
          price: data.price !== undefined ? Number(data.price) : undefined,
          createdAt: data.createdAt || new Date().toISOString(),
        });
      });

      return items;
    } catch (error) {
      console.error("Error fetching products from client Firestore:", error);
      return DEFAULT_PRODUCTS;
    }
  }

  try {
    const productsSnap = await adminDb
      .collection("products")
      .orderBy("createdAt", "desc")
      .get();

    if (productsSnap.empty) {
      return DEFAULT_PRODUCTS;
    }

    const items: DbProduct[] = [];
    productsSnap.forEach((doc: any) => {
      const data = doc.data();
      items.push({
        id: doc.id,
        name: data.name || "",
        description: data.description || "",
        category: data.category || "General",
        imageUrl: data.imageUrl || data.img || "/img/final/1.png", // fallback image
        size: data.size || "",
        length: data.length || "",
        price: data.price !== undefined ? Number(data.price) : undefined,
        createdAt: data.createdAt || new Date().toISOString(),
      });
    });
    return items;
  } catch (error) {
    console.error("Error fetching products from Firestore:", error);
    return DEFAULT_PRODUCTS;
  }
}
