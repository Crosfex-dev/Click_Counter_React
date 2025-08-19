import './App.css';
import clickImage from './imgs/clickImage.png'
import Boton from './components/Boton';
import Contador from './components/Contador';
import { useState } from 'react';

function App() {

  const [numClics, setNumClics] = useState(0);

  const contarClick = ()=>{
    setNumClics(numClics+1);
  }

  const reiniciarClick=()=>{
    setNumClics(0);
  }

  return (
    <div className="App">
      <div className='clickImage-container'>
        <h2>Click Counter</h2>
        <img 
          className='clickImage-logo'
          src={clickImage}
          alt='clickImage-logo'
        />
      </div>
      <div className='container'>
        <Contador numClics={numClics}/>
        <Boton
        texto='Click'
        esBotonDeClic={true}
        manejarClic={contarClick}/>
        <Boton
        texto='Reiniciar'
        esBotonDeClic={false}
        manejarClic={reiniciarClick}
        />
      </div>

    </div>
  );
}

export default App;
