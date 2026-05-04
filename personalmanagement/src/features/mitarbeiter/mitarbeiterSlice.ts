/*Lógica central de estado de empleados usando redux Toolkit.
Maneja acciones como : agregar, eliminar, cargar empleados desde API.
Define reducers y extraReducers (si conecta a servicios externos)*/

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Mitarbeiter {
    id: number;
    name: string;
    position: String;
    gehalt: number;
}

interface MitarbeiterState{
    liste: Mitarbeiter[];
    loading: boolean;
    error: string | null;
}

const initialState: MitarbeiterState ={
    liste: [],
    loading: false,
    error: null,

};

const mitarbeiterSlice = createSlice ({
    name: 'mitarbeiter',
    initialState,
    reducers: {
        setMitarbeiter(state, action: PayloadAction<Mitarbeiter[]>){
            state.liste = action.payload;
        },
        addMitarbeiter(state, action: PayloadAction<Mitarbeiter>){
            state.liste.push(action.payload);
        },
        removeMitarbeiter(state, action: PayloadAction<number>){
            state.liste = state.liste.filter(e => e.id !== action.payload);
        },
    },
});

export const {setMitarbeiter, addMitarbeiter, removeMitarbeiter} = mitarbeiterSlice.actions;
export default mitarbeiterSlice.reducer;