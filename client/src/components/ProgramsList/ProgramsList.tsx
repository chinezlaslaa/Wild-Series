import "./ProgramsList.css";
import { useEffect, useState } from "react";
import type { Program } from "../../types/programtype";

const ProgramsList = () => {
  const [programs, setPrograms] = useState<Program[]>([]);
  useEffect(() => {
    fetch("http://localhost:3310/api/programs")
      .then((response) => response.json())
      .then((data) => setPrograms(data))
      .catch((error) => console.error("Error fetching programs:", error));
  }, []);

  return (
    <div className="programs-list">
      {programs.map((program) => (
        <div key={program.id} className="program-card">
          <img
            src={program.poster}
            alt={`${program.title} Poster`}
            className="program-poster"
          />
          <div className="program-details">
            <h2 className="program-title">{program.title}</h2>
            <p className="program-synopsis">Synopsis : {program.synopsis}</p>
            <p className="program-info">
              Pays : {program.country} - Année de sortie :{program.year}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProgramsList;
