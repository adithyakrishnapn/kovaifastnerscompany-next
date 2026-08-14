import { adminDb } from "./firebaseAdminApp";

export interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  createdAt: string;
}

const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: "default-1",
    imageUrl: "/img/1.jpg",
    caption: "Manufacturing Facility",
    createdAt: new Date().toISOString(),
  },
  {
    id: "default-2",
    imageUrl: "/img/6.jpg",
    caption: "Heading Machinery",
    createdAt: new Date().toISOString(),
  },
  {
    id: "default-3",
    imageUrl: "/img/3.jpg",
    caption: "Thread Rolling Station",
    createdAt: new Date().toISOString(),
  },
  {
    id: "default-4",
    imageUrl: "/img/4.jpg",
    caption: "Finished Hex Bolts",
    createdAt: new Date().toISOString(),
  },
  {
    id: "default-5",
    imageUrl: "/img/7.jpg",
    caption: "Quality Inspection Room",
    createdAt: new Date().toISOString(),
  },
];

export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (!adminDb) {
    console.log("Using default gallery items (Firebase Admin SDK not initialized)");
    return DEFAULT_GALLERY;
  }

  try {
    const gallerySnap = await adminDb
      .collection("gallery")
      .orderBy("createdAt", "desc")
      .get();

    if (gallerySnap.empty) {
      return DEFAULT_GALLERY;
    }

    const items: GalleryItem[] = [];
    gallerySnap.forEach((doc: any) => {
      items.push({
        id: doc.id,
        ...doc.data(),
      } as GalleryItem);
    });
    return items;
  } catch (error) {
    console.error("Error fetching gallery from Firestore:", error);
    return DEFAULT_GALLERY;
  }
}
