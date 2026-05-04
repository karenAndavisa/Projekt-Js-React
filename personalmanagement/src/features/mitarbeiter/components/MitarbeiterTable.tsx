/*Tabla dinámica con filtros / orden / columnas*/

import React, { useEffect } from "react";
import { DataGrid, GridColDef} from '@mui/x-data-grid';
import { useAppDispatch, useAppSelector} from '../../../hooks/reduxHooks';
import { fetchMitarbeiter } from "../../../services/mitarbeiterSrevice";
import { setMitarbeiter } from "../mitarbeiterSlice";

const columns: GridColDef[] = [

    { field: 'id', headerName: 'ID', width: 70},
    { field: 'name', headerName: 'Name', width: 200 },
    { field: 'position', headerName: 'Position', width: 200 },
    { field: 'gehalt', headerName: 'Gehalt', width: 200 },
];

export const MitarbeiterTable: React.FC = ()=> {

const dispatch = useAppDispatch();
const liste = useAppSelector((state)=> state.mitarbeiter.liste);

        useEffect (()=> {
            fetchMitarbeiter().then((data)=> dispatch(setMitarbeiter(data)))
        }, [dispatch]);


        return (
            <div style = {{height: 400, width: '100%'}}> 
            <DataGrid rows={liste} columns={columns} 
            initialState = {{
            pagination: { paginationModel:{ pageSize: 5, page: 0}}
        }}
            pageSizeOptions={[8]} />
            </div>
        );
};