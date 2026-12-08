import { array, coerce, object, string } from "zod";
import { roomCategories } from "@/lib/catalog";

export const RoomSchema = object({
  name: string().min(1),
  category: string().refine((value) => value === "" || roomCategories.some((option) => option === value), "Pilih kategori kamar yang valid."),
  description: string().min(50),
  capacity: coerce.number().gt(0),
  price: coerce.number().gt(0),
  amenities: array(string()).nonempty(),
});

export const ReserveSchema = object({
  name: string().trim().min(2, "Masukkan nama lengkap.").max(100, "Nama maksimal 100 karakter."),
  phone: string().trim().regex(/^\+?[\d\s()-]{9,22}$/, "Masukkan nomor telepon yang valid.")
    .refine((value) => value.replace(/\D/g, "").length >= 9, "Masukkan nomor telepon yang valid."),
});
