import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Ordonnance } from '../types/ordonnance.types';
import logo from '../logo.png'; // Vite handles this as a data URL or path

export const generateOrdonnancePDF = (ordonnance: Ordonnance) => {
  const doc = new jsPDF();

  // Colors and styling
  const primaryColor = '#005f73'; // Teal color
  
  // --- Branding Header ---
  // Logo
  try {
    doc.addImage(logo, 'PNG', 15, 10, 20, 20);
  } catch (e) {
    console.warn("Could not load logo in PDF", e);
  }

  // VITACARE Title
  doc.setFontSize(24);
  doc.setTextColor(primaryColor);
  doc.setFont('helvetica', 'bold');
  doc.text('VITACARE', 38, 24);
  
  // Tagline/Subtitle
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.setFont('helvetica', 'italic');
  doc.text('Votre santé, notre priorité', 38, 29);

  // Main Title
  doc.setFontSize(20);
  doc.setTextColor(primaryColor);
  doc.setFont('helvetica', 'bold');
  doc.text('ORDONNANCE MÉDICALE', 105, 50, { align: 'center' });
  
  // --- Doctor & Patient Info ---
  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);
  
  // Doctor details (Left)
  const medecinName = `Dr. ${ordonnance.medecin?.user?.firstName || ''} ${ordonnance.medecin?.user?.lastName || ''}`;
  doc.setFont('helvetica', 'bold');
  doc.text(medecinName, 20, 65);
  
  doc.setFont('helvetica', 'normal');
  const medecinPhone = ordonnance.medecin?.user?.phone || 'Non spécifié';
  const medecinEmail = ordonnance.medecin?.user?.email || '';
  doc.text(`Tél: ${medecinPhone}`, 20, 71);
  doc.text(medecinEmail, 20, 77);

  // Patient details (Right)
  doc.setFont('helvetica', 'bold');
  doc.text('Patient:', 120, 65);
  doc.setFont('helvetica', 'normal');
  const patientFirstName = ordonnance.patient?.user?.firstName || '';
  const patientLastName = ordonnance.patient?.user?.lastName || '';
  const patientName = `${patientFirstName} ${patientLastName}`;
  doc.text(patientName, 120, 71);
  
  if (ordonnance.patient?.user?.dateOfBirth) {
    const age = new Date().getFullYear() - new Date(ordonnance.patient.user.dateOfBirth).getFullYear();
    doc.text(`Âge: ${age} ans`, 120, 77);
  }

  // Date
  doc.text(`Fait le: ${new Date(ordonnance.date).toLocaleDateString('fr-FR')}`, 120, 85);

  // Divider
  doc.setDrawColor(primaryColor);
  doc.setLineWidth(0.5);
  doc.line(20, 92, 190, 92);

  // --- Medicaments Table ---
  const tableData = ordonnance.medicaments.map(med => [
    med.nom,
    med.posologie,
    med.duree
  ]);

  autoTable(doc, {
    startY: 100,
    head: [['Médicament', 'Posologie', 'Durée']],
    body: tableData,
    theme: 'striped',
    headStyles: { fillColor: primaryColor, textColor: 255 },
    styles: { fontSize: 11, cellPadding: 5 }
  });

  let finalY = (doc as any).lastAutoTable.finalY || 100;

  // --- Instructions ---
  if (ordonnance.instructions) {
    finalY += 15;
    doc.setFont('helvetica', 'bold');
    doc.text('Instructions supplémentaires:', 20, finalY);
    
    finalY += 7;
    doc.setFont('helvetica', 'normal');
    const splitInstructions = doc.splitTextToSize(ordonnance.instructions, 170);
    doc.text(splitInstructions, 20, finalY);
    finalY += (splitInstructions.length * 7);
  }

  // --- Footer / Signature ---
  finalY += 30;
  
  // Signature Box
  doc.setDrawColor(200, 200, 200);
  doc.rect(130, finalY - 5, 60, 35);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Signature du médecin:', 135, finalY + 5);
  
  // Doctor's "Signature" (his name in a more decorative/bold font)
  doc.setFontSize(14);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(primaryColor);
  doc.text(medecinName, 135, finalY + 18);
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text(`Pour le patient: ${patientName}`, 135, finalY + 26);
  
  // Save PDF
  const safeFilename = patientName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  const filename = `Ordonnance_VITACARE_${safeFilename}_${new Date(ordonnance.date).toISOString().split('T')[0]}.pdf`;
  doc.save(filename);
};
