-- CreateTable
CREATE TABLE `ordonnances` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `patientId` INTEGER NOT NULL,
    `medecinId` INTEGER NOT NULL,
    `date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `medicaments` JSON NOT NULL,
    `instructions` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `ordonnances_patientId_date_idx`(`patientId`, `date`),
    INDEX `ordonnances_medecinId_date_idx`(`medecinId`, `date`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ordonnances` ADD CONSTRAINT `ordonnances_patientId_fkey` FOREIGN KEY (`patientId`) REFERENCES `patients`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ordonnances` ADD CONSTRAINT `ordonnances_medecinId_fkey` FOREIGN KEY (`medecinId`) REFERENCES `medecins`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
