-- Initial Medical Terms for VitaCare Glossary
INSERT INTO medical_terms (terme, definitionSimple, definitionMedicale, conseils, niveauRisque, createdAt) VALUES 
(
    'Glycémie', 
    'La glycémie est le taux de sucre dans votre sang. Pour une personne non diabétique, elle est normalement comprise entre 0,70 et 1,10 g/L à jeun.', 
    'Concentration de glucose dans le plasma sanguin. Régulée principalement par l''insuline et le glucagon. Valeurs normales à jeun : 3,9 à 6,1 mmol/L (0,70 à 1,10 g/L).',
    'Vérifiez votre glycémie aux heures recommandées par votre médecin. Notez les résultats dans l''onglet Constantes.', 
    'Variable', 
    NOW()
),
(
    'Hypertension', 
    'On parle d’hypertension quand la pression du sang dans les artères est trop élevée de façon permanente. Cela fatigue le cœur et abîme les vaisseaux.', 
    'Augmentation pathologique de la tension artérielle. Définie classiquement par une pression systolique ≥ 140 mmHg et/ou diastolique ≥ 90 mmHg lors de mesures répétées.',
    'Réduisez votre consommation de sel et pratiquez une activité physique régulière.', 
    'Élevé', 
    NOW()
),
(
    'Hypoglycémie', 
    'C''est quand votre taux de sucre dans le sang est trop bas (souvent en dessous de 0,70 g/L). Vous pouvez vous sentir faible, avoir faim ou trembler.', 
    'Diminution du taux de glucose dans le sang au-dessous de la limite normale. Généralement < 0,70 g/L chez le patient diabétique.',
    'Ayez toujours du sucre sur vous. En cas de crise, prenez 3 morceaux de sucre ou un jus de fruit.', 
    'Critique', 
    NOW()
),
(
    'Tension Artérielle', 
    'C''est la force exercée par le sang contre les parois des artères. On donne deux chiffres (ex: 12/8). Le premier est la pression quand le cœur bat, le second quand il se repose.', 
    'Pression du sang dans le système artériel. Se compose de la pression systolique (maximale) et diastolique (minimale). Mesurée en millimètres de mercure (mmHg).',
    'La tension idéale pour un adulte est d''environ 120/80 mmHg.', 
    'Variable', 
    NOW()
),
(
    'SpO2', 
    'C''est le taux d''oxygène dans votre sang. Il doit normalement être compris entre 95% et 100%.', 
    'Saturation pulsée en oxygène. Reflète le pourcentage d''hémoglobine saturée en oxygène par rapport à l''hémoglobine totale dans le sang artériel.',
    'Si votre taux descend en dessous de 92% de façon persistante, contactez votre médecin.', 
    'Moyen', 
    NOW()
);
