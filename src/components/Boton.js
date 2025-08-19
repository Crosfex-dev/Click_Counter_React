import React from 'react';

function Boton({ texto, esBotonDeClic, manejarClic }) {
    return ( 
        <button
            className={esBotonDeClic ? 'botonClic' : 'botonReiniciar'}
            onClick={manejarClic}>
            {texto}
        </button>
     );
}

export default Boton;