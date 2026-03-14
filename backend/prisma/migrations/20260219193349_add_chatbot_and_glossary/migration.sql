-- CreateTable
CREATE TABLE `medical_terms` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `terme` VARCHAR(191) NOT NULL,
    `definitionSimple` TEXT NOT NULL,
    `definitionMedicale` TEXT NOT NULL,
    `conseils` TEXT NULL,
    `niveauRisque` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `medical_terms_terme_key`(`terme`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chatbot_messages` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `role` ENUM('PATIENT', 'MEDECIN', 'ADMIN') NOT NULL,
    `question` TEXT NOT NULL,
    `reponse` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `chatbot_messages` ADD CONSTRAINT `chatbot_messages_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
