export type MemoryItem = {
  slug: string;
  title: string;
  coverImage: string;
  images: string[];
  videos: string[];
  story: string;
  excerpt: string;
};

export const memories: MemoryItem[] = [
  {
    slug: "first-day-at-school",
    title: "First Day at School",
    coverImage: "/images/school-01.jpg",
    images: [
      "/images/school-02.jpg",
      "/images/school-03.jpg",
      "/images/school-04.jpg",
      "/images/school-05.jpg",
      "/images/school-06.jpg",
    ],
    videos: ["/videos/school-01.MOV"],
    story:
      "Siapa sangka, dari tempat yang awalnya terasa asing, aku malah justru menemukan seseorang yang perlahan menjadi rumah. Waktu itu kita hanya dua orang yang belum saling mengenal. Tapi sekarang, aku ketemu orang yang paling cantik dan baik sedunia di hari yang paling sederhana itu.",
    excerpt: "A first day remembered for its warmth, laughter, and the way the world felt new again.",
  },
  {
    slug: "morning-at-the-lake",
    title: "Morning at the Lake",
    coverImage: "/images/lake-01.jpg",
    images: [
      "/images/lake-02.jpg",
      "/images/lake-03.jpg",
      "/images/IMG_6268.jpg",
      "/images/IMG_6269.jpg",
      "/images/IMG_6271.jpg",
      "/images/IMG_6272.jpg",
    ],
    videos: ["/videos/cf76119d86184607a27619f8e3f52811.MOV"],
    story:
      "Kita hanya berdiri, tertawa, dan mengabadikan momen tanpa sadar kalau suatu hari foto ini akan menjadi kenangan yang sangat berharga. Aku banyak belajar bahwa kebahagiaan ternyata bukan tentang pergi ke tempat yang indah, tapi tentang siapa yang menemani setiap langkahku. Selama itu kamu, tempat mana pun akan selalu terasa istimewa.",
    excerpt: "Still water, slow mornings, and a kind of peace that felt ours alone.",
  },
  {
    slug: "the-last-light",
    title: "The Last Light",
    coverImage: "/images/IMG_6274.jpg",
    images: [
      "/images/IMG_6275.jpg",
      "/images/IMG_6276.jpg",
      "/images/IMG_6278.jpg",
      "/images/IMG_6279.jpg",
      "/images/IMG_6280.jpg",
      "/images/IMG_6281.jpg",
      "/images/IMG_6282.jpg",
    ],
    videos: ["/videos/fd0db3cc99fe45e6919d0431d9d9167b.MOV"],
    story:
      "Tapi bersamamu, aku berharap setiap perpisahan hanya sementara. Di balik senyummu yang sederhana, aku menemukan ketenangan yang belum pernah aku rasakan sebelumnya. Kalau suatu hari nanti aku diminta memilih satu tempat untuk pulang, aku ingin pulang ke pelukan dan senyummu.",
    excerpt: "The evening held us in its glow and never let go.",
  },
];

export const latestMemories = memories.slice(0, 3);
