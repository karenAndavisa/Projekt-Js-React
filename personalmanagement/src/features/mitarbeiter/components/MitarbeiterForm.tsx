/*Formulario de alta o edición // crear formulario para agregar empleados que se conecte a json-server y a Redux*/

import React from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch } from "../../../hooks/reduxHooks";
import { addMitarbeiter, Mitarbeiter } from "../mitarbeiterSlice";
import { useAppSelector } from "../../../hooks/reduxHooks";

type FormValues = {
    name: string;
    position: string;
    gehalt: number;
};

export const MitarbeiterForm: React.FC = () => {
    const dispatch = useAppDispatch();
    const { register, handleSubmit, reset } = useForm<FormValues>();

    
        // Crear nuevo empleado
        const liste = useAppSelector (state => state.mitarbeiter.liste)
        const onSubmit = async (data: FormValues) => {
            const lastId = liste.length > 0 ? Math.max(...liste.map((m) => m.id)) : 0;
            
            const newMiterbeiter: Mitarbeiter = {
                id: lastId +1,
                name: data.name,
                position: data.position,
                gehalt: data.gehalt,
            };

            // Guardar en Redux
            dispatch(addMitarbeiter(newMiterbeiter));

            // guardar en json-server
            await fetch("http://localhost:3001/mitarbeiter", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(newMiterbeiter),
            });

            reset();
    };

    return(
        <form onSubmit={handleSubmit(onSubmit)} style={{marginBottom: "20px"}}>
            <input {...register("name")} placeholder="Name" required/>
            <input {...register("position")} placeholder="Position" required/>
            <input {...register("gehalt", {valueAsNumber: true})} type= "number" placeholder="Gehalt" required/>
            <button type="submit">Mitarbeiter hinzufügen</button>
        </form>
    );
};