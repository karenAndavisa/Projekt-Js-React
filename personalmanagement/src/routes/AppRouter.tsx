/*Define todas las rutras de la aplicacion usando REact Router, relaciona: "URL con la página correspondiente*/
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MitarbeiterPage } from '../pages/mitarbeiterPage/MitarbeiterPage';

export const AppRouter: React.FC = ()=> (
    
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<MitarbeiterPage />}/>
        </Routes>
    </BrowserRouter>
  )



