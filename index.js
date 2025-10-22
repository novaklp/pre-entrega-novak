
import { log } from 'console';
import { URL } from 'url';

const API_BASE_URL = new URL('https://fakestoreapi.com');

const args = process.argv.slice(2);

const metodo = args[0] ? args[0].toUpperCase() : 'null';

const [ruta, ...datos] = args.slice(1);

async function main() {

    if (args.length === 0) {
        console.log(`Comando no reconocido. Sintaxis: npm run start ${metodo} ${ruta} ${datos.join(' ')}`);
        return;
    }

    try {

        await manejarComandos(metodo, ruta, datos);

    } catch (error) {
        console.error('Error:', error.message);         
    }
}

async function manejarComandos(metodo, ruta, datos) {

    const urlCompleta = API_BASE_URL + ruta;

    switch (metodo) {
            case 'GET':
                await consultarProductos(urlCompleta);
            break;
            case 'POST':
                await crearProducto(urlCompleta, datos);
            break;
            case 'PUT':
                await modificarProducto(urlCompleta, datos);
            break;
            case 'DELETE':
                await eliminarProducto(urlCompleta);
            break;  
        default:
            console.log(`Método no reconocido: ${metodo}`); 
    }
}

async function consultarProductos(url) {

    try{
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Error ${response.status}: No se pudo Obtener los productos.`);
            }

            const data = await response.json();

            console.log(`Consulta Exitosa a: ${url}`);

            if(url === API_BASE_URL + 'products'){
                console.log(`Listado de productos, total: ${data.length} productos:`);
                console.log(data);

            }else{
                console.log('Producto Solicitado:');
                console.log(data);
            }
    } catch (error) {
        console.error(`Falló la consulta GET: ${error.message}`);
    }

}

async function crearProducto(url, datos) {
   
        const [title, price, category] = datos;

        if (!title || !price || !category) {
            throw new Error('Faltan datos para crear el producto. Se requieren: title, price, category.');
        }

        const nuevoProducto = {
            title,
            price: parseFloat(price),
            category,

        };
        try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoProducto)
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status}: No se pudo crear el producto.`);
        }
        const data = await response.json();
        console.log('Producto creado exitosamente:', data);
    } catch (error) {
        console.error(`Falló la creación del producto: ${error.message}`);
    }
}
async function modificarProducto(url, datos) {//Agregue el PUT para completar el CRUD =)

    const [title, price] = datos;

        if (!title || !price) {
            throw new Error('Faltan datos para modificar el producto. Se requieren: title y price.');
        }
    const productoModificado = {
        title,
        price: parseFloat(price),
    
    };  

    try{

        const response = await fetch(url, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productoModificado)
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status}: No se pudo modificar el producto.`);
        }
        
        const data = await response.json();

        console.log(`El Producto con ID ${url.split('/').pop()} fue modificado Exitosamente, Los campos modificados son (Titulo: ${data.title} y Precio: ${data.price})`);


    } catch (error) {
        console.error(`Falló la modificación del producto: ${error.message}`);

    }

}
async function eliminarProducto(url) {

    try {
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status}: No se pudo eliminar el producto.`);
        }
        const data = await response.json();
        console.log('Producto eliminado exitosamente:', data);
    } catch (error) {
        console.error(`Falló la eliminación del producto: ${error.message}`);   
    }
}

main();
