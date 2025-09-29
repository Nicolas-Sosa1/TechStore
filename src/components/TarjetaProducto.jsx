import styles from '../css/TarjetaProducto.module.css'
import PropTypes from 'prop-types'; 
import { useState } from 'react';

const TarjetaProducto=({nombreProducto, precio, descripcion, enStock:stockInicial})=>{

    let mensaje;
    let claseStock;
    const [stock, setStock] = useState(stockInicial);

    function functionContador() {
            if (stock > 0) {
                setStock(stock - 1);
            }
    }

    if(stock>0){
        mensaje = `En stock ${stock}`;
        claseStock = styles.enStock;
    }
    else{
        mensaje = 'Agotado';
        claseStock = styles.agotado;
    }


    return (
        <div className={styles.tarjetaProducto}>
        <h3>{nombreProducto}</h3>
        <p>{precio}</p>
        <p>{descripcion}</p>
        <p className={claseStock}>{mensaje}</p>
        <div>
            <button  className={styles.btnComprar} onClick={functionContador} disabled={stock === 0}>Comprar</button>
        </div>
    </div>
    );
    

}

TarjetaProducto.propTypes={
    nombreProducto:PropTypes.string.isRequired,
    precio: PropTypes.number.isRequired,
    descripcion:PropTypes.string.isRequired,
    enStock: PropTypes.number.isRequired

}



export default TarjetaProducto;