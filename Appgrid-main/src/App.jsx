import React from 'react'
import Appgrid from './assets/Appgrid' //Importamos el componente Appgrid

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Ejemplo de breakpoints en MUI</h1>
      {/*Mostramos los 3 botones responsivos(significa que se adaptan a la pantalla)*/}
      <Appgrid />
    </div>
  )
}