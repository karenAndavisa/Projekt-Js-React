/*Archivo responsable de crear y configurar el store global de Redux Toolkit. Aqui se registran todos los slices 
y middlewares. Es el punto central del estado global de la aplicación */

import {configureStore, GetState} from '@reduxjs/toolkit';
import mitarbeiterReducer from '../features/mitarbeiter/mitarbeiterSlice';

export const store = configureStore({
    reducer: {
        mitarbeiter: mitarbeiterReducer,
    },
});

export type RotState = ReturnType <typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
