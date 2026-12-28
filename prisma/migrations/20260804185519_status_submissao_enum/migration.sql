/*
  Warnings:

  - You are about to drop the `Autor` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `descricao` on the `Departamento` table. All the data in the column will be lost.
  - Added the required column `UnidadeAcademicaId` to the `Departamento` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nome` to the `Departamento` table without a default value. This is not possible if the table is not empty.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Autor";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "UnidadeAcademica" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "sigla" TEXT NOT NULL,
    "nome" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Curso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "sigla" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "unidadeAcademicaId" INTEGER NOT NULL,
    CONSTRAINT "Curso_unidadeAcademicaId_fkey" FOREIGN KEY ("unidadeAcademicaId") REFERENCES "UnidadeAcademica" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_AutoresSubmissao" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_AutoresSubmissao_A_fkey" FOREIGN KEY ("A") REFERENCES "Submissao" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_AutoresSubmissao_B_fkey" FOREIGN KEY ("B") REFERENCES "Usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Departamento" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "sigla" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "UnidadeAcademicaId" INTEGER NOT NULL,
    CONSTRAINT "Departamento_UnidadeAcademicaId_fkey" FOREIGN KEY ("UnidadeAcademicaId") REFERENCES "UnidadeAcademica" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Departamento" ("id", "sigla") SELECT "id", "sigla" FROM "Departamento";
DROP TABLE "Departamento";
ALTER TABLE "new_Departamento" RENAME TO "Departamento";
CREATE UNIQUE INDEX "Departamento_sigla_key" ON "Departamento"("sigla");
CREATE TABLE "new_Usuario" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT,
    "ehAutor" BOOLEAN NOT NULL DEFAULT true,
    "ehRevisor" BOOLEAN NOT NULL DEFAULT false,
    "ehAdmin" BOOLEAN NOT NULL DEFAULT false,
    "role" TEXT NOT NULL DEFAULT 'AUTOR',
    "departamentoId" INTEGER,
    "cursoId" INTEGER,
    CONSTRAINT "Usuario_departamentoId_fkey" FOREIGN KEY ("departamentoId") REFERENCES "Departamento" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Usuario_cursoId_fkey" FOREIGN KEY ("cursoId") REFERENCES "Curso" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Usuario" ("departamentoId", "email", "id", "nome", "role") SELECT "departamentoId", "email", "id", "nome", "role" FROM "Usuario";
DROP TABLE "Usuario";
ALTER TABLE "new_Usuario" RENAME TO "Usuario";
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "UnidadeAcademica_sigla_key" ON "UnidadeAcademica"("sigla");

-- CreateIndex
CREATE UNIQUE INDEX "Curso_sigla_key" ON "Curso"("sigla");

-- CreateIndex
CREATE UNIQUE INDEX "_AutoresSubmissao_AB_unique" ON "_AutoresSubmissao"("A", "B");

-- CreateIndex
CREATE INDEX "_AutoresSubmissao_B_index" ON "_AutoresSubmissao"("B");
