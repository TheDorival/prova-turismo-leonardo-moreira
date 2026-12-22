-- CreateTable
CREATE TABLE "Agencia" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "cidade" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Excursao" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "destino" TEXT NOT NULL,
    "data" TEXT NOT NULL,
    "vagas" INTEGER NOT NULL,
    "agenciaId" INTEGER NOT NULL,
    CONSTRAINT "Excursao_agenciaId_fkey" FOREIGN KEY ("agenciaId") REFERENCES "Agencia" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
