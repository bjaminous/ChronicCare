-- CreateTable
CREATE TABLE `disponibilites` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `medecinId` INTEGER NOT NULL,
    `dateTime` DATETIME(3) NOT NULL,
    `isReserved` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `disponibilites_medecinId_dateTime_idx`(`medecinId`, `dateTime`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `disponibilites` ADD CONSTRAINT `disponibilites_medecinId_fkey` FOREIGN KEY (`medecinId`) REFERENCES `medecins`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
