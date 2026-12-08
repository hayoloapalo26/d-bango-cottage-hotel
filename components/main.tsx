import Card from "@/components/card";
import { getRooms } from "@/lib/data";
import Link from "next/link";

const Main = async () => {
  const rooms = await getRooms();

  if (!rooms || rooms.length === 0) {
    return (
      <div className="max-w-screen-xl py-10 pb-20 px-4 mx-auto">
        <div className="bg-brand-cream-soft border border-brand-sage-light rounded-sm p-10 text-center max-w-xl mx-auto shadow-sm">
          <h2 className="text-2xl font-bold text-brand-wood mb-2">
            No Rooms Available Yet
          </h2>
          <p className="text-gray-600 mb-6">
            Our riverside cottages and dormitories are currently being prepared.
            Please check back soon or contact us for availability.
          </p>
          <Link
            href="/contact"
            className="inline-block px-6 py-2.5 bg-brand-sage text-white font-semibold rounded-sm hover:bg-brand-sage-dark transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl py-6 pb-20 px-4 mx-auto">
      <div className="grid gap-7 md:grid-cols-3">
        {rooms.map((room) => (
          <Card room={room} key={room.id} />
        ))}
      </div>
    </div>
  );
};

export default Main;
