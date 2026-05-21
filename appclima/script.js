const contenedorClima = document.getElementById("clima");

async function obtenerClima()
{
    try
    {
        const respuesta = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=-34.61&longitude=-58.38&daily=temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto"
        );

        console.log(respuesta)

        if(!respuesta.ok)
        {
            throw new Error("Error al obtener clima");
        }

        
        const datos = await respuesta.json();

        console.log(datos)
        mostrarPronostico(datos.daily);
    }
    catch(error)
    {
        console.error(error);
    }
}
/*
ASYNC function 

FETCH = PETICION HTTPS

AWAIT PARA ESPERAR Y RECIBIR CORRECTAMENTE ESOS DATOS

const datos = await respuesta.json();

*/

function mostrarPronostico(pronostico)
{
    contenedorClima.innerHTML = "";

    
    const titulo = document.createElement("h2");
    titulo.textContent = "Pronóstico de 7 días";

    contenedorClima.appendChild(titulo);


    pronostico.time.forEach((fecha, index) =>
    {
        
        const tarjetaDia = document.createElement("div");
        tarjetaDia.classList.add("dia");
        
        const fechaElemento = document.createElement("h3");
        fechaElemento.textContent = fecha;
        
        const maxima = document.createElement("p");
        maxima.textContent =
        `🌡️ Máxima: ${pronostico.temperature_2m_max[index]}°C`;
        
        const minima = document.createElement("p");
        minima.textContent =
        `❄️ Mínima: ${pronostico.temperature_2m_min[index]}°C`;
        
        tarjetaDia.appendChild(fechaElemento);
        tarjetaDia.appendChild(maxima);
        tarjetaDia.appendChild(minima);


        
        contenedorClima.appendChild(tarjetaDia);
    });
}

obtenerClima();