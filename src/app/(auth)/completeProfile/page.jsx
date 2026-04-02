"use client";

import { useState, useEffect } from "react";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../../../../firebase/config";
import { useRouter } from "next/navigation";
import "./completeProfile.css";

export default function CompleteProfile() {
  const [formData, setFormData] = useState({
    email: "",
    nom: "",
    prenom: "",
    identifiant: "",
    role: "professeur",
    telephone: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;

    const fetchUserData = async () => {
      try {
        setLoading(true);
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setFormData({
            email: data.email || user.email,
            nom: data.nom || "",
            prenom: data.prenom || "",
            identifiant: data.identifiant || "",
            role: data.role || "professeur",
            telephone: data.telephone || "",
          });
        }
      } catch (err) {
        console.error(err);
        setError("Erreur chargement des données");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [user]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.nom || !formData.prenom || !formData.identifiant) {
      setError("Veuillez remplir tous les champs obligatoires");
      return;
    }

    try {
      setSaving(true);
      const docRef = doc(db, "users", user.uid);
      
      // First update: set all basic info
      await updateDoc(docRef, {
        nom: formData.nom,
        prenom: formData.prenom,
        identifiant: formData.identifiant,
        role: formData.role,
        telephone: formData.telephone,
        profileCompleted: true,
      });

      // If user is a professor, set profileCompleted to false
      if (formData.role === "professeur") {
        await updateDoc(docRef, {
          profileCompleted: false,
        });
        console.log("Professor profile saved - needs additional information");
        // Navigate to professor-specific profile completion page
        router.push("/emploi"); // Change this to your professor additional info page
      } else {
        // For other roles, profile is complete
        console.log("Profile completed for non-professor role");
        router.push("/");
      }
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la sauvegarde");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="loading">Chargement...</p>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Complete Your Profile</h2>
        
        {formData.role === "professeur" && (
          <div className="info-message" style={{ 
            background: "#fff3cd", 
            padding: "10px", 
            borderRadius: "5px", 
            marginBottom: "15px",
            color: "#856404"
          }}>
            ⚠️ إذا كنت أستاذ يجب تعمير جدول أوقاتك
          </div>
        )}

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="Email"
            readOnly
          />
          <input
            type="text"
            name="nom"
            value={formData.nom}
            placeholder="Nom"
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="prenom"
            value={formData.prenom}
            placeholder="Prénom"
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="identifiant"
            value={formData.identifiant}
            placeholder="Identifiant"
            onChange={handleChange}
            required
          />
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="professeur">Professeur</option>
            <option value="surveillant">Surveillant</option>
            <option value="directeur">Directeur</option>
          </select>
          <input
            type="text"
            name="telephone"
            value={formData.telephone}
            placeholder="Téléphone"
            onChange={handleChange}
          />

          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}