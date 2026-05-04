/*Página qu emuestra la tabla completa de empleados , filtros y acciones principales*/

import React from 'react'
import { MitarbeiterTable} from '../../features/mitarbeiter/components/MitarbeiterTable';
import { MitarbeiterForm } from '../../features/mitarbeiter/components/MitarbeiterForm';


export const MitarbeiterPage: React.FC = ()=> {
  return (
    <div style={{padding: "20px"}}>
        <h1>Liste der Mitarbeiter</h1>
        {/*  incluimos formulario en la página de empleados */}
        <MitarbeiterForm /> 
        <MitarbeiterTable />    
    </div>
  );
};

export default MitarbeiterPage;