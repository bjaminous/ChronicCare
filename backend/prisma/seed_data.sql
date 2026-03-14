-- VitaCare Final Seed Script (Anonymous & Comprehensive)
-- Includes 1 Admin, 10 Medecins, 10 Patients, and 10+ records for all tables.
-- Uses variables to handle auto-increment IDs safely.

SET FOREIGN_KEY_CHECKS = 0;

-- 1. ADMIN USER
INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) 
VALUES ('admin@vitacare.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Admin', 'VitaCare', 'ADMIN', '0123456789', 'Siège Social, Paris', NOW(), NOW());
SET @u_admin = LAST_INSERT_ID();


-- 2. MEDECINS (10 Doctors)
INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('dr.martin@medecin.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Jean', 'Martin', 'MEDECIN', '0601010101', 'Paris', NOW(), NOW());
SET @u_m1 = LAST_INSERT_ID();
INSERT INTO `medecins` (userId, specialization, licenseNumber, yearsOfExperience, createdAt, updatedAt) VALUES (@u_m1, 'Cardiologue', 'RPPS-ANON-01', 15, NOW(), NOW());
SET @m1 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('dr.dubois@medecin.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Marie', 'Dubois', 'MEDECIN', '0601010102', 'Lyon', NOW(), NOW());
SET @u_m2 = LAST_INSERT_ID();
INSERT INTO `medecins` (userId, specialization, licenseNumber, yearsOfExperience, createdAt, updatedAt) VALUES (@u_m2, 'Diabétologue', 'RPPS-ANON-02', 8, NOW(), NOW());
SET @m2 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('dr.legrand@medecin.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Pierre', 'Legrand', 'MEDECIN', '0601010103', 'Marseille', NOW(), NOW());
SET @u_m3 = LAST_INSERT_ID();
INSERT INTO `medecins` (userId, specialization, licenseNumber, yearsOfExperience, createdAt, updatedAt) VALUES (@u_m3, 'Généraliste', 'RPPS-ANON-03', 20, NOW(), NOW());
SET @m3 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('dr.petit@medecin.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Alice', 'Petit', 'MEDECIN', '0601010104', 'Lille', NOW(), NOW());
SET @u_m4 = LAST_INSERT_ID();
INSERT INTO `medecins` (userId, specialization, licenseNumber, yearsOfExperience, createdAt, updatedAt) VALUES (@u_m4, 'Pédiatre', 'RPPS-ANON-04', 12, NOW(), NOW());
SET @m4 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('dr.moreau@medecin.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Luc', 'Moreau', 'MEDECIN', '0601010105', 'Bordeaux', NOW(), NOW());
SET @u_m5 = LAST_INSERT_ID();
INSERT INTO `medecins` (userId, specialization, licenseNumber, yearsOfExperience, createdAt, updatedAt) VALUES (@u_m5, 'Neurologue', 'RPPS-ANON-05', 25, NOW(), NOW());
SET @m5 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('dr.leroy@medecin.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Emma', 'Leroy', 'MEDECIN', '0601010106', 'Nantes', NOW(), NOW());
SET @u_m6 = LAST_INSERT_ID();
INSERT INTO `medecins` (userId, specialization, licenseNumber, yearsOfExperience, createdAt, updatedAt) VALUES (@u_m6, 'Ophtalmologue', 'RPPS-ANON-06', 5, NOW(), NOW());
SET @m6 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('dr.roux@medecin.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Marc', 'Roux', 'MEDECIN', '0601010107', 'Strasbourg', NOW(), NOW());
SET @u_m7 = LAST_INSERT_ID();
INSERT INTO `medecins` (userId, specialization, licenseNumber, yearsOfExperience, createdAt, updatedAt) VALUES (@u_m7, 'Dermatologue', 'RPPS-ANON-07', 18, NOW(), NOW());
SET @m7 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('dr.blanc@medecin.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Julie', 'Blanc', 'MEDECIN', '0601010108', 'Toulouse', NOW(), NOW());
SET @u_m8 = LAST_INSERT_ID();
INSERT INTO `medecins` (userId, specialization, licenseNumber, yearsOfExperience, createdAt, updatedAt) VALUES (@u_m8, 'Endocrinologue', 'RPPS-ANON-08', 10, NOW(), NOW());
SET @m8 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('dr.fontaine@medecin.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Paul', 'Fontaine', 'MEDECIN', '0601010109', 'Nice', NOW(), NOW());
SET @u_m9 = LAST_INSERT_ID();
INSERT INTO `medecins` (userId, specialization, licenseNumber, yearsOfExperience, createdAt, updatedAt) VALUES (@u_m9, 'Psychiatre', 'RPPS-ANON-09', 15, NOW(), NOW());
SET @m9 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('dr.guerin@medecin.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Sophie', 'Guérin', 'MEDECIN', '0601010110', 'Montpellier', NOW(), NOW());
SET @u_m10 = LAST_INSERT_ID();
INSERT INTO `medecins` (userId, specialization, licenseNumber, yearsOfExperience, createdAt, updatedAt) VALUES (@u_m10, 'Gynécologue', 'RPPS-ANON-10', 22, NOW(), NOW());
SET @m10 = LAST_INSERT_ID();


-- 3. PATIENTS (10 Patients)
INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('patient.durand@test.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Thomas', 'Durand', 'PATIENT', '0610101001', 'Annecy', NOW(), NOW());
SET @u_p1 = LAST_INSERT_ID();
INSERT INTO `patients` (userId, dateOfBirth, bloodType, chronicDiseases, allergies, emergencyContact, assignedMedecinId, createdAt, updatedAt) VALUES
(@u_p1, '1975-04-12', 'A+', 'Hypertension', 'Pénicilline', '0600000001', @m1, NOW(), NOW());
SET @p1 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('patient.moreau@test.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Sophie', 'Moreau', 'PATIENT', '0610101002', 'Nice', NOW(), NOW());
SET @u_p2 = LAST_INSERT_ID();
INSERT INTO `patients` (userId, dateOfBirth, bloodType, chronicDiseases, allergies, emergencyContact, assignedMedecinId, createdAt, updatedAt) VALUES
(@u_p2, '1988-11-23', 'O-', 'Diabète Type 2', 'Arachides', '0600000002', @m2, NOW(), NOW());
SET @p2 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('patient.leroy@test.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Lucas', 'Leroy', 'PATIENT', '0610101003', 'Brest', NOW(), NOW());
SET @u_p3 = LAST_INSERT_ID();
INSERT INTO `patients` (userId, dateOfBirth, bloodType, chronicDiseases, allergies, emergencyContact, assignedMedecinId, createdAt, updatedAt) VALUES
(@u_p3, '1962-07-05', 'B+', 'Insuffisance Cardiaque', 'Iode', '0600000003', @m1, NOW(), NOW());
SET @p3 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('patient.simon@test.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Julie', 'Simon', 'PATIENT', '0610101004', 'Lorient', NOW(), NOW());
SET @u_p4 = LAST_INSERT_ID();
INSERT INTO `patients` (userId, dateOfBirth, bloodType, chronicDiseases, allergies, emergencyContact, assignedMedecinId, createdAt, updatedAt) VALUES
(@u_p4, '1992-01-30', 'AB+', 'Asthme', 'Pollen', '0600000004', @m3, NOW(), NOW());
SET @p4 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('patient.foucher@test.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Antoine', 'Foucher', 'PATIENT', '0610101005', 'Grenoble', NOW(), NOW());
SET @u_p5 = LAST_INSERT_ID();
INSERT INTO `patients` (userId, dateOfBirth, bloodType, chronicDiseases, allergies, emergencyContact, assignedMedecinId, createdAt, updatedAt) VALUES
(@u_p5, '1950-09-15', 'A-', 'Hypertension, Diabète', NULL, '0600000005', @m2, NOW(), NOW());
SET @p5 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('camille.richard@test.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Camille', 'Richard', 'PATIENT', '0610101006', 'Metz', NOW(), NOW());
SET @u_p6 = LAST_INSERT_ID();
INSERT INTO `patients` (userId, dateOfBirth, bloodType, chronicDiseases, allergies, emergencyContact, assignedMedecinId, createdAt, updatedAt) VALUES
(@u_p6, '1980-03-25', 'O+', 'Migraines', NULL, '0600000006', @m3, NOW(), NOW());
SET @p6 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('hugo.laurent@test.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Hugo', 'Laurent', 'PATIENT', '0610101007', 'Orléans', NOW(), NOW());
SET @u_p7 = LAST_INSERT_ID();
INSERT INTO `patients` (userId, dateOfBirth, bloodType, chronicDiseases, allergies, emergencyContact, assignedMedecinId, createdAt, updatedAt) VALUES
(@u_p7, '1970-12-10', 'B-', 'Lupus', 'Fruits à coque', '0600000007', @m5, NOW(), NOW());
SET @p7 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('clara.bertrand@test.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Clara', 'Bertrand', 'PATIENT', '0610101008', 'Angers', NOW(), NOW());
SET @u_p8 = LAST_INSERT_ID();
INSERT INTO `patients` (userId, dateOfBirth, bloodType, chronicDiseases, allergies, emergencyContact, assignedMedecinId, createdAt, updatedAt) VALUES
(@u_p8, '1995-06-18', 'A+', 'Allergies saisonnières', 'Acariens', '0600000008', @m4, NOW(), NOW());
SET @p8 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('nathan.gilles@test.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Nathan', 'Gilles', 'PATIENT', '0610101009', 'Tours', NOW(), NOW());
SET @u_p9 = LAST_INSERT_ID();
INSERT INTO `patients` (userId, dateOfBirth, bloodType, chronicDiseases, allergies, emergencyContact, assignedMedecinId, createdAt, updatedAt) VALUES
(@u_p9, '1955-08-04', 'O+', 'Hypothyroïdie', 'Latex', '0600000009', @m8, NOW(), NOW());
SET @p9 = LAST_INSERT_ID();

INSERT INTO `users` (email, password, firstName, lastName, role, phone, address, createdAt, updatedAt) VALUES
('manon.favre@test.fr', '$2b$10$ATNe0b7Cjj7IM80SBdzrCu29NOVM/CZz3QVmil6LTf1PZWE4zbiGG', 'Manon', 'Favre', 'PATIENT', '0610101010', 'Reims', NOW(), NOW());
SET @u_p10 = LAST_INSERT_ID();
INSERT INTO `patients` (userId, dateOfBirth, bloodType, chronicDiseases, allergies, emergencyContact, assignedMedecinId, createdAt, updatedAt) VALUES
(@u_p10, '1968-10-29', 'B+', 'Arthrite', NULL, '0600000010', @m9, NOW(), NOW());
SET @p10 = LAST_INSERT_ID();


-- 4. CONSTANTES (10+ records)
INSERT INTO `constantes` (patientId, systolicBP, diastolicBP, heartRate, bloodGlucose, weight, temperature, oxygenSaturation, notes, measuredAt, createdAt) VALUES
(@p1, 140, 90, 75, 95.0, 82.0, 36.6, 98, 'Stable', DATE_SUB(NOW(), INTERVAL 5 DAY), NOW()),
(@p1, 145, 95, 80, 98.0, 82.5, 36.7, 97, 'Fatigue', DATE_SUB(NOW(), INTERVAL 4 DAY), NOW()),
(@p2, 120, 80, 72, 160.0, 75.0, 36.8, 98, 'Post-repas', DATE_SUB(NOW(), INTERVAL 5 DAY), NOW()),
(@p2, 115, 75, 70, 105.0, 74.5, 36.5, 99, 'À jeun', DATE_SUB(NOW(), INTERVAL 4 DAY), NOW()),
(@p3, 130, 85, 88, 100.0, 90.0, 36.6, 96, 'Essoufflement léger', DATE_SUB(NOW(), INTERVAL 5 DAY), NOW()),
(@p4, 110, 70, 65, 90.0, 60.0, 36.7, 98, 'Normal', DATE_SUB(NOW(), INTERVAL 5 DAY), NOW()),
(@p5, 150, 100, 85, 180.0, 88.0, 36.8, 98, 'Oubli traitement', DATE_SUB(NOW(), INTERVAL 5 DAY), NOW()),
(@p6, 118, 78, 72, 92.0, 65.0, 36.6, 99, 'Normal', DATE_SUB(NOW(), INTERVAL 5 DAY), NOW()),
(@p7, 125, 82, 74, 95.0, 70.0, 36.7, 98, 'Stable', DATE_SUB(NOW(), INTERVAL 5 DAY), NOW()),
(@p8, 115, 75, 68, 88.0, 58.0, 36.5, 99, 'Normal', DATE_SUB(NOW(), INTERVAL 5 DAY), NOW()),
(@p9, 122, 80, 70, 94.0, 72.0, 36.6, 98, 'Stable', DATE_SUB(NOW(), INTERVAL 5 DAY), NOW()),
(@p10, 128, 84, 76, 110.0, 77.0, 36.7, 97, 'Douleur articulaire', DATE_SUB(NOW(), INTERVAL 5 DAY), NOW());
SET @c_last = LAST_INSERT_ID();


-- 5. GLOSSARY (10 records)
INSERT IGNORE INTO `medical_terms` (terme, definitionSimple, definitionMedicale, conseils, niveauRisque, createdAt) VALUES
('Hypertension', 'Tension artérielle trop élevée.', 'Élévation de la PA systolique >= 140 ou diastolique >= 90.', 'Réduisez le sel.', 'Moyen/Élevé', NOW()),
('Glycémie', 'Sucre dans le sang.', 'Concentration de glucose plasmatique.', 'Alimentation équilibrée.', 'Variable', NOW()),
('SpO2', 'Oxygène dans le sang.', 'Saturation pulsée en oxygène.', '95-100% est normal.', 'Bas', NOW()),
('Bradycardie', 'Cœur trop lent.', 'Rythme < 60 bpm.', 'Consulter si vertiges.', 'Moyen', NOW()),
('Tachycardie', 'Cœur trop rapide.', 'Rythme > 100 bpm.', 'Gérer le stress.', 'Moyen', NOW()),
('IMC', 'Indice de masse corporelle.', 'Poids(kg) / Taille²(m).', 'Cible entre 18.5 et 25.', 'Variable', NOW()),
('Oedème', 'Gonflement.', 'Accumulation anormale de liquide.', 'Surveillez le poids.', 'Variable', NOW()),
('Dyspnée', 'Difficulté à respirer.', 'Sensation d''essoufflement.', 'Repos immédiat.', 'Moyen/Haut', NOW()),
('Protéinurie', 'Protéines dans les urines.', 'Présence de protéines dans l''urine.', 'Bilan rénal requis.', 'Moyen', NOW()),
('Diurétique', 'Fait uriner davantage.', 'Médicament augmentant la diurèse.', 'Hydratation régulière.', 'Bas', NOW());


-- 6. RENDEZ-VOUS (10 records)
INSERT INTO `rendez_vous` (patientId, medecinId, dateTime, duration, status, reason, notes, createdAt, updatedAt) VALUES
(@p1, @m1, DATE_ADD(NOW(), INTERVAL 2 DAY), 30, 'SCHEDULED', 'Suivi cardio', 'ECG prévu', NOW(), NOW()),
(@p2, @m2, DATE_ADD(NOW(), INTERVAL 5 DAY), 45, 'SCHEDULED', 'Bilan diabète', NULL, NOW(), NOW()),
(@p3, @m1, DATE_SUB(NOW(), INTERVAL 10 DAY), 30, 'COMPLETED', 'Contrôle annuel', 'Stable', NOW(), NOW()),
(@p4, @m3, DATE_ADD(NOW(), INTERVAL 1 DAY), 30, 'SCHEDULED', 'Consultation asthme', NULL, NOW(), NOW()),
(@p5, @m2, DATE_ADD(NOW(), INTERVAL 3 DAY), 30, 'SCHEDULED', 'Urgence glycémie', NULL, NOW(), NOW()),
(@p6, @m3, DATE_ADD(NOW(), INTERVAL 7 DAY), 30, 'SCHEDULED', 'Migraine chronique', NULL, NOW(), NOW()),
(@p7, @m5, DATE_ADD(NOW(), INTERVAL 4 DAY), 30, 'SCHEDULED', 'Suivi Lupus', NULL, NOW(), NOW()),
(@p8, @m4, DATE_ADD(NOW(), INTERVAL 6 DAY), 30, 'SCHEDULED', 'Test allergie', NULL, NOW(), NOW()),
(@p9, @m8, DATE_ADD(NOW(), INTERVAL 8 DAY), 30, 'SCHEDULED', 'Dosage TSH', NULL, NOW(), NOW()),
(@p10, @m9, DATE_ADD(NOW(), INTERVAL 9 DAY), 30, 'SCHEDULED', 'Bilan articulaire', NULL, NOW(), NOW());


-- 7. ALERTES (10 records)
INSERT INTO `alertes` (patientId, constanteId, type, severity, message, isResolved, createdAt) VALUES
(@p1, @c_last-11, 'HIGH_BLOOD_PRESSURE', 'HIGH', 'Tension 145/95', 0, NOW()),
(@p2, @c_last-9, 'HIGH_GLUCOSE', 'MEDIUM', 'Glycémie 160', 1, NOW()),
(@p3, @c_last-7, 'LOW_OXYGEN', 'HIGH', 'Saturation 96%', 0, NOW()),
(@p5, @c_last-5, 'HIGH_GLUCOSE', 'CRITICAL', 'Glycémie 180', 0, NOW()),
(@p5, @c_last-5, 'HIGH_BLOOD_PRESSURE', 'MEDIUM', 'Tension 150/100', 0, NOW()),
(@p1, @c_last-11, 'ABNORMAL_HEART_RATE', 'LOW', 'BPM 80', 1, NOW()),
(@p2, @c_last-9, 'CRITICAL_WEIGHT_CHANGE', 'LOW', 'Variation poids', 1, NOW()),
(@p3, @c_last-7, 'MISSED_MEASUREMENT', 'MEDIUM', 'Oubli mesure', 0, NOW()),
(@p4, @c_last-6, 'OTHER', 'LOW', 'Note patiente', 1, NOW()),
(@p10, @c_last, 'OTHER', 'LOW', 'Douleur signalée', 0, NOW());


-- 8. MESSAGES (10 records)
INSERT INTO `messages` (senderId, receiverId, subject, content, isRead, createdAt) VALUES
(@u_m1, @u_p1, 'Résultats', 'Vos résultats sont bons.', 1, NOW()),
(@u_p1, @u_m1, 'Question', 'Merci docteur.', 0, NOW()),
(@u_m2, @u_p2, 'Rappel', 'N''oubliez pas votre insuline.', 1, NOW()),
(@u_p2, @u_m2, 'OK', 'C''est noté.', 0, NOW()),
(@u_m3, @u_p4, 'Traitement', 'Ajustement de la dose.', 0, NOW()),
(@u_m3, @u_p6, 'Consultation', 'Nous nous voyons demain.', 1, NOW()),
(@u_p7, @u_m5, 'Urgent', 'Besoin d''un avis.', 0, NOW()),
(@u_m5, @u_p7, 'Réponse', 'Je vous appelle.', 1, NOW()),
(@u_m4, @u_p8, 'Analyse', 'Tests négatifs.', 0, NOW()),
(@u_m8, @u_p9, 'Traitement', 'Continuer ainsi.', 0, NOW());


-- 9. DISPONIBILITES (10 records)
INSERT INTO `disponibilites` (medecinId, dateTime, isReserved, createdAt) VALUES
(@m1, DATE_ADD(NOW(), INTERVAL 10 DAY), 0, NOW()),
(@m2, DATE_ADD(NOW(), INTERVAL 11 DAY), 0, NOW()),
(@m3, DATE_ADD(NOW(), INTERVAL 12 DAY), 1, NOW()),
(@m4, DATE_ADD(NOW(), INTERVAL 13 DAY), 0, NOW()),
(@m5, DATE_ADD(NOW(), INTERVAL 14 DAY), 0, NOW()),
(@m6, DATE_ADD(NOW(), INTERVAL 15 DAY), 0, NOW()),
(@m7, DATE_ADD(NOW(), INTERVAL 16 DAY), 0, NOW()),
(@m8, DATE_ADD(NOW(), INTERVAL 17 DAY), 0, NOW()),
(@m9, DATE_ADD(NOW(), INTERVAL 18 DAY), 0, NOW()),
(@m10, DATE_ADD(NOW(), INTERVAL 19 DAY), 0, NOW());


-- 10. CHATBOT MESSAGES (10 records)
INSERT INTO `chatbot_messages` (userId, role, question, reponse, createdAt) VALUES
(@u_p1, 'PATIENT', 'Qu''est-ce que l''hypertension ?', 'C''est une pression artérielle trop élevée.', NOW()),
(@u_p2, 'PATIENT', 'Comment gérer mon diabète ?', 'Suivez votre régime et prenez vos médicaments.', NOW()),
(@u_m1, 'MEDECIN', 'Quels sont les derniers protocoles pour l''HTA ?', 'Les nouvelles recommandations incluent...', NOW()),
(@u_admin, 'ADMIN', 'Comment ajouter un utilisateur ?', 'Allez dans l''onglet Utilisateurs et cliquez sur Ajouter.', NOW()),
(@u_p3, 'PATIENT', 'C''est quoi la SpO2 ?', 'C''est le taux d''oxygène dans votre sang.', NOW()),
(@u_p4, 'PATIENT', 'Conseils pour l''asthme ?', 'Évitez les déclencheurs comme le pollen.', NOW()),
(@u_m2, 'MEDECIN', 'Définition de la Bradycardie ?', 'Cœur qui bat à moins de 60 bpm.', NOW()),
(@u_admin, 'ADMIN', 'Qu''est-ce qu''un log système ?', 'C''est une trace d''activité de l''application.', NOW()),
(@u_p5, 'PATIENT', 'Pourquoi mon poids varie ?', 'Cela peut être lié à la rétention d''eau.', NOW()),
(@u_p6, 'PATIENT', 'Conseils pour les migraines ?', 'Reposez-vous dans le noir.', NOW());

SET FOREIGN_KEY_CHECKS = 1;
