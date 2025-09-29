
import './App.css'
import TarjetaProducto from './components/TarjetaProducto'

function App() {

  const tarjetasProducto= [{
    nombreProducto: "Laptop", 
    precio:1500,
    descripcion:"Una potente laptop poara trabajar y jugar.",
    enStock: 10
  },{
    nombreProducto: "Smartphone", 
    precio:800,
    descripcion:"Una smartphone de última generación.",
    enStock: 10
  },{
    nombreProducto: "Auriculares", 
    precio:200,
    descripcion:"Auriculares con cancelación de ruido.",
    enStock: 10
},{
    nombreProducto: "Monitor", 
    precio:300,
    descripcion:"Monitor 4K para una experiencia visual increíble.",
    enStock: 10
}
  ]

    
  return (
    <>
    <div className='main_container'>
      <h1>TeachStore - Tu Destino para la Mejor Tecnología</h1>
      <div className='container'>
        {

          tarjetasProducto.map((productos, i ) =>{
            return <TarjetaProducto key={i} nombreProducto= {productos.nombreProducto} 
            precio={productos.precio}  descripcion={productos.descripcion}
            enStock={productos.enStock}/>

          })
        }

      </div>

    </div>
     

      
    </>
  );
}

export default App
