"use client";

import React from "react";
import { useRouter } from "next/navigation";
import "./classe.css";
import { classData } from "./classData";

const Classe = () => {
  const router = useRouter();

  const gotoClass = (id_class) => {
    router.push(`/classe/${id_class}`);
  };

  return (
    <div className="classMain">
      <h1>قائمة الأقسام</h1>

      <div className="classes">
        {classData.map((classe) => (
          <div
            className="classCard"
            key={classe.id_class}
            onClick={() => gotoClass(classe.id_class)}
          >
            {classe.libelle}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Classe;
