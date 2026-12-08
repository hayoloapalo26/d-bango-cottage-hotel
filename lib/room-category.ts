import { roomCategories, type RoomCategory } from "@/lib/catalog";

export function getRoomCategory(room: { name: string; category?: string | null }): RoomCategory | undefined {
  const explicit = roomCategories.find((category) => category === room.category);
  if (explicit) return explicit;

  const name = room.name.toLowerCase();
  if (/\b(dorm(?:itory)?|asrama|asrama bersama|bunk)\b/.test(name)) return "dormitory";
  if (/\b(family|keluarga)\b/.test(name)) return "family-room";
  if (/\b(private|privat)\b/.test(name)) return "private-room";
}
