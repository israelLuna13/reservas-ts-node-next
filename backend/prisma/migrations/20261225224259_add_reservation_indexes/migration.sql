-- CreateIndex
CREATE INDEX "reservations_user_starts_idx" ON "reservations"("user_id", "starts_at" DESC, "id" DESC);

-- CreateIndex
CREATE INDEX "reservations_resource_starts_idx" ON "reservations"("resource_id", "starts_at");
