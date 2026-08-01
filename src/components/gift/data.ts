import kittyAsset from "@/assets/OUR.jpeg";
import mochiHug from "@/assets/Saree.jpeg";
import mochiDuo from "@/assets/Cute.jpeg";
import flowerBasket from "@/assets/Funny.jpeg";

export const kitty = kittyAsset;
export { mochiHug, mochiDuo, flowerBasket };

export type Polaroid = {
  img: string;
  alt: string;
  note: string;
};

export const polaroids: Polaroid[] = [
  {
    img: kittyAsset,
    alt: "Mana photo",
    note: "Mana First photo.",
  },
  {
    img: mochiDuo,
    alt: "Cute",
    note: "Entha cute gah untav telsa endulo😘😘😘😘😘😘.",
  },
  {
    img: mochiHug,
    alt: "Saree",
    note: "Na kosam Saree katukunapudu",
  },
  {
    img: flowerBasket,
    alt: "Funny",
    note: "Elaa unav chudu😂😂.",
  },
];

export const truths = [
  {
    n: "01",
    title: "Ni lo nak istam ayinadi",
    body: "Nuvu nak eche priority the way you love me.",
  },
  {
    n: "02",
    title: "Ni lo nachanidi ",
    body: "Nik em ana anipisthe kottu thitu kani odhilesi velipoku.",
  },
  {
    n: "03",
    title: "Forgive me",
    body: "Entha varaki nen em ana thapu chesi unte sorry😘.",
  },
  {
    n: "04",
    title: "Fights",
    body: "Godavalu common kani bad thoughts em ana osthe ee page visit avvuuu 🖤",
  },
  {
    n: "05",
    title: "Love",
    body: "Nuvu ante nak chala ante chala istam maybe sometimes express cheyakenu.",
  },
  {
    n: "06",
    title: "Na final message",
    body: "Love You Sita🫂🖤",
  },
];
