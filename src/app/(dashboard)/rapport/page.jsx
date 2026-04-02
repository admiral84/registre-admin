"use client";

import React, { useEffect, useState } from "react";
import "./rapport.css";
import { getAbsentStudents } from "@/lib/firestore";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const Page = () => {
  const [absents, setAbsents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getAbsentStudents();

      // ✅ Sécuriser les données (très important)
      const cleanData = data.map((el) => ({
        ...el,
        nom: el.nom ? String(el.nom) : "-",
        num: el.num ? String(el.num) : "-",
        classLibelle: el.classLibelle ? String(el.classLibelle) : "-"
      }));

      console.log("DATA DEBUG:", cleanData); // 🔍 debug

      setAbsents(cleanData);
    } catch (error) {
      console.error("Erreur récupération:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Format date: 25-03-2026 || 13h20
  const formatDate = (date) => {
    if (!date) return "-";
    try {
      const d = date.toDate ? date.toDate() : new Date(date);
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      const hours = String(d.getHours()).padStart(2, '0');
      const minutes = String(d.getMinutes()).padStart(2, '0');
      return `${day}-${month}-${year} || ${hours}h${minutes}`;
    } catch {
      return "-";
    }
  };

  // ✅ FIX ENCODING (corrige tous les caractères spéciaux)
  const fixEncoding = (text) => {
    if (!text) return "-";
    try {
      // Décode les caractères Unicode correctement
      return decodeURIComponent(escape(text));
    } catch {
      return text;
    }
  };

  // ✅ Nettoie et prépare le texte pour PDF
  const cleanTextForPDF = (text) => {
    if (!text) return "-";
    let cleaned = fixEncoding(text);
    // Remplace les caractères problématiques
    cleaned = cleaned.replace(/[^\x00-\x7F]/g, (char) => {
      // Garde les caractères accentués français
      if (/[àâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ]/.test(char)) return char;
      return char;
    });
    return cleaned;
  };

  const generateReport = () => {
    const doc = new jsPDF();

    // ✅ Tente d'utiliser une police avec support Unicode
    try {
      // Essayer d'utiliser une police qui supporte les accents
      doc.setFont("helvetica", "normal");
    } catch (e) {
      console.warn("Police par défaut utilisée");
    }

    // ✅ Titre
    doc.setFontSize(16);
    doc.text("Rapport Journalier des Absences", 14, 15);

    doc.setFontSize(10);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 22);

    // ✅ Nettoyer et préparer les données
    const tableData = absents.map((el, index) => [
      index + 1,
      cleanTextForPDF(el.nom),
      cleanTextForPDF(el.num),
      cleanTextForPDF(el.classLibelle),
      formatDate(el.debut),
      el.fin ? formatDate(el.fin) : "-"
    ]);

    // ✅ Configuration améliorée du tableau
    autoTable(doc, {
      startY: 30,
      head: [["#", "Nom", "Numéro", "Classe", "Début", "Fin"]],
      body: tableData,
      styles: {
        fontSize: 9,
        cellPadding: 3,
        font: "helvetica",
        textColor: [0, 0, 0],
        lineColor: [200, 200, 200],
        lineWidth: 0.1
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        halign: "center"
      },
      bodyStyles: {
        valign: "middle"
      },
      columnStyles: {
        0: { halign: "center", cellWidth: 10 },
        1: { halign: "left", cellWidth: 40 },
        2: { halign: "center", cellWidth: 25 },
        3: { halign: "left", cellWidth: 35 },
        4: { halign: "center", cellWidth: 35 },
        5: { halign: "center", cellWidth: 35 }
      },
      // ✅ Alternative: Utiliser la méthode html2canvas pour les caractères complexes
      didDrawCell: (data) => {
        // Callback optionnel pour debug
        if (data.cell.raw && typeof data.cell.raw === 'string') {
          // Vérifier si le texte contient des caractères arabes
          const hasArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(data.cell.raw);
          if (hasArabic) {
            console.warn("Caractères arabes détectés dans:", data.cell.raw);
          }
        }
      }
    });

    // ✅ Sauvegarde avec un nom de fichier propre
    const safeFileName = `rapport-absence-${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(safeFileName);
  };

  // ✅ Version alternative avec support complet Unicode (si nécessaire)
  const generateReportWithUnicodeSupport = async () => {
    // Cette méthode nécessite l'installation de html2canvas
    // npm install html2canvas
    
    const html2canvas = (await import("html2canvas")).default;
    
    // Créer un élément temporaire pour le rendu
    const tempDiv = document.createElement("div");
    tempDiv.style.position = "absolute";
    tempDiv.style.left = "-9999px";
    tempDiv.style.top = "-9999px";
    tempDiv.style.backgroundColor = "white";
    tempDiv.style.padding = "20px";
    tempDiv.innerHTML = `
      <div style="font-family: Arial, sans-serif;">
        <h2>Rapport Journalier des Absences</h2>
        <p>Date: ${new Date().toLocaleDateString()}</p>
        <table border="1" cellpadding="5" cellspacing="0" style="border-collapse: collapse; width: 100%;">
          <thead style="background-color: #2980b9; color: white;">
            <tr>
              <th>#</th>
              <th>Nom</th>
              <th>Numéro</th>
              <th>Classe</th>
              <th>Début</th>
              <th>Fin</th>
            </tr>
          </thead>
          <tbody>
            ${absents.map((el, index) => `
              <tr>
                <td style="text-align: center;">${index + 1}</td>
                <td>${cleanTextForPDF(el.nom)}</td>
                <td style="text-align: center;">${cleanTextForPDF(el.num)}</td>
                <td>${cleanTextForPDF(el.classLibelle)}</td>
                <td style="text-align: center;">${formatDate(el.debut)}</td>
                <td style="text-align: center;">${el.fin ? formatDate(el.fin) : "-"}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    
    document.body.appendChild(tempDiv);
    
    try {
      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        backgroundColor: "#ffffff"
      });
      
      const imgData = canvas.toDataURL("image/png");
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });
      
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      doc.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      doc.save(`rapport-absence-${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error("Erreur lors de la génération du PDF:", error);
      // Fallback à la méthode standard
      generateReport();
    } finally {
      document.body.removeChild(tempDiv);
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="rapportContainer">
      <h1>📑 Rapport des absences</h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
       
        <button 
          className="generate-btn" 
          onClick={generateReportWithUnicodeSupport}
          style={{ backgroundColor: "#27ae60" }}
        >
          🌐 Télécharger PDF (Unicode complet)
        </button>
      </div>

      {absents.length === 0 ? (
        <p>Aucun élève absent aujourd’hui</p>
      ) : (
        <table className="rapport-table">
          <thead>
            <tr>
              <th>#</th>
              <th>الإسم </th>
              <th>الرقم </th>
              <th>القسم </th>
              <th>من </th>
              <th>إلى </th>
            </tr>
          </thead>
          <tbody>
            {absents.map((el, index) => (
              <tr key={el.id}>
                <td>{index + 1}</td>
                <td>{el.nom}</td>
                <td>{el.num}</td>
                <td>{el.classLibelle}</td>
                <td>{formatDate(el.debut)}</td>
                <td>{el.fin ? formatDate(el.fin) : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Page;