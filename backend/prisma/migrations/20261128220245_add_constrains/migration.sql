-- AlterTable
ALTER TABLE "reservations" ALTER COLUMN "starts_at" DROP DEFAULT,
ALTER COLUMN "ends_at" DROP DEFAULT;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "is_active" BOOLEAN NOT NULL DEFAULT true;

-- Manual: restricciones CHECK
ALTER TABLE "reservations" ADD CONSTRAINT reservations_ends_after_starts CHECK (starts_at < ends_at);
ALTER TABLE "resources" ADD CONSTRAINT resources_capacity_positive CHECK (capacity > 0);

