-- Tambah kolom pemilik, sementara boleh kosong supaya tugas lama tidak hilang.
ALTER TABLE "tasks" ADD COLUMN "userId" TEXT;

-- Tugas lama diberikan ke user terakhir yang mendaftar sebelum tugas itu dibuat.
UPDATE "tasks" SET "userId" = (
  SELECT "users"."id" FROM "users"
  WHERE "users"."createdAt" <= "tasks"."createdAt"
  ORDER BY "users"."createdAt" DESC
  LIMIT 1
);

-- Setelah terisi, kolom pemilik wajib ada.
ALTER TABLE "tasks" ALTER COLUMN "userId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
