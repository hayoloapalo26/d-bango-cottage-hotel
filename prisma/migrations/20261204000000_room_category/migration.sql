ALTER TABLE "Room" ADD COLUMN "category" TEXT;

CREATE INDEX "Reservation_roomId_starDate_endDate_idx" ON "Reservation"("roomId", "starDate", "endDate");
