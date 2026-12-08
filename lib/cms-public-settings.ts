import { getContent } from "@/lib/cms-store";
import { getContactDetails } from "@/lib/booking-config";

export async function getPublicContact() {
  const defaults = getContactDetails();
  const content = await getContent();
  return {
    email: content["contact:email"] ?? defaults.email,
    whatsapp: (content["contact:whatsapp"] ?? defaults.whatsapp).replace(/\D/g, ""),
    address: content["contact:address"] ?? defaults.address,
    maps: content["contact:maps"] ?? defaults.maps,
  };
}
