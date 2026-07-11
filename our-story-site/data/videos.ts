export type VideoItem = {
  slug: string;
  title: string;
  duration: string;
  src: string;
  thumbnail: string;
};

export const videos: VideoItem[] = [
  {
    slug: "rome-night",
    title: "Rome at Night",
    duration: "00:41",
    src: "/videos/2b871e709a864da28acd96f6c421ac62.MOV",
    thumbnail: "/images/memory-01.svg",
  },
  {
    slug: "lake-morning",
    title: "Lake Morning",
    duration: "00:34",
    src: "/videos/cf76119d86184607a27619f8e3f52811.MOV",
    thumbnail: "/images/memory-04.svg",
  },
  {
    slug: "last-light",
    title: "Last Light",
    duration: "00:28",
    src: "/videos/fd0db3cc99fe45e6919d0431d9d9167b.MOV",
    thumbnail: "/images/memory-07.svg",
  },
  {
    slug: "winter-city",
    title: "Winter City",
    duration: "00:31",
    src: "/videos/b63a78129914468d9dccc8dad9d5d3cc.MOV",
    thumbnail: "/images/memory-10.svg",
  },
  {
    slug: "school-day-one",
    title: "School Day One",
    duration: "00:07",
    src: "/videos/school-01.MOV",
    thumbnail: "/images/school-01.jpg",
  },
  {
    slug: "school-day-two",
    title: "School Day Two",
    duration: "00:11",
    src: "/videos/school-02.MOV",
    thumbnail: "/images/school-02.jpg",
  },
  {
    slug: "school-day-three",
    title: "School Day Three",
    duration: "00:09",
    src: "/videos/school-03.MOV",
    thumbnail: "/images/school-03.jpg",
  },
];
