/*Funciones Crud especifica para empleados , internamente usa apiClient.ts
ejm: getmitarbeiter(), create, update, delete ...etc */

import { Mitarbeiter } from '../features/mitarbeiter/mitarbeiterSlice';

export const fetchMitarbeiter =  async () : Promise <Mitarbeiter[]> => {
    const res = await fetch ("http://localhost:3001/mitarbeiter");
    const data = await res.json();
    return data;
};