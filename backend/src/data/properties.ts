export type Property = {
  id: string;
  title: string;
  location: string;
  price: string;
  imageUrl: string;
  beds: number;
  baths: number;
  area: number;
};

export const properties: Property[] = [
  {
    id: "prop-1",
    title: "Cozy Downtown Loft",
    location: "Bangkok (Sathorn)",
    price: "฿8,900,000",
    imageUrl: "https://picsum.photos/id/1018/600/400",
    beds: 2,
    baths: 2,
    area: 85,
  },
  {
    id: "prop-2",
    title: "Beachfront Escape",
    location: "Phuket (Kamala Beach)",
    price: "฿15,500,000",
    imageUrl: "https://picsum.photos/id/1015/600/400",
    beds: 3,
    baths: 3,
    area: 140,
  },
  {
    id: "prop-3",
    title: "Modern Family Home",
    location: "Chiang Mai (Hang Dong)",
    price: "฿6,200,000",
    imageUrl: "https://picsum.photos/id/1019/600/400",
    beds: 4,
    baths: 3,
    area: 190,
  },
  {
    id: "prop-4",
    title: "Skyline Penthouse",
    location: "Bangkok (Thonglor)",
    price: "฿22,000,000",
    imageUrl: "https://picsum.photos/id/1025/600/400",
    beds: 3,
    baths: 4,
    area: 210,
  },
  {
    id: "prop-5",
    title: "Lakeside Retreat",
    location: "Khon Kaen (Ubolratana)",
    price: "฿4,300,000",
    imageUrl: "https://picsum.photos/id/1035/600/400",
    beds: 3,
    baths: 2,
    area: 160,
  },
];

