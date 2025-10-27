const express = require('express');
const fetch = require('node-fetch');

const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

/**
 * Endpoint que retorna una frase aleatoria
 * Realiza una petición a la API de ZenQuotes para obtener una cita motivacional
 */
app.get('/random-quote', async (req, res) => {
    try {
        // Realizamos la petición a la API de ZenQuotes
        const response = await fetch('https://zenquotes.io/api/random');
        const data = await response.json();
        
        // Extraemos la frase y el autor del primer elemento
        const quote = {
            frase: data[0].q,
            autor: data[0].a
        };
        
        res.json(quote);
    } catch (error) {
        console.error('Error al obtener frase:', error);
        res.status(500).json({ 
            error: 'No se pudo obtener la frase',
            mensaje: error.message 
        });
    }
});

/**
 * Endpoint que compara dos valores y retorna el mayor
 * Soporta comparación de números y strings
 * Para strings, calcula el peso de cada carácter usando su valor ASCII
 */
app.post('/comparar', (req, res) => {
    const { a, b } = req.body;
    
    // Validamos que se hayan enviado los parámetros
    if (a === undefined || b === undefined) {
        return res.status(400).json({ 
            error: 'Se requieren los parámetros "a" y "b" en el body' 
        });
    }
    
    let resultado;
    
    // Comprobamos si ambos son números
    const aEsNumero = !isNaN(a) && !isNaN(parseFloat(a)) && isFinite(a);
    const bEsNumero = !isNaN(b) && !isNaN(parseFloat(b)) && isFinite(b);
    
    if (aEsNumero && bEsNumero) {
        // Si ambos son números, comparamos numéricamente
        const numA = parseFloat(a);
        const numB = parseFloat(b);
        resultado = numA > numB ? { mayor: numA, tipo: 'numero' } : { mayor: numB, tipo: 'numero' };
    } else {
        // Si son strings, calculamos el peso ASCII
        const pesoA = calcularPesoASCII(String(a));
        const pesoB = calcularPesoASCII(String(b));
        
        resultado = pesoA > pesoB 
            ? { mayor: String(a), peso: pesoA, tipo: 'string' }
            : { mayor: String(b), peso: pesoB, tipo: 'string' };
    }
    
    res.json({
        comparando: { a, b },
        resultado: resultado
    });
});

/**
 * Función helper que calcula el peso ASCII de una cadena
 * Suma los valores ASCII de todos los caracteres
 */
function calcularPesoASCII(cadena) {
    let peso = 0;
    for (let i = 0; i < cadena.length; i++) {
        peso += cadena.charCodeAt(i);
    }
    return peso;
}

// Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Endpoints disponibles:`);
    console.log(`  GET  http://localhost:${PORT}/random-quote`);
    console.log(`  POST http://localhost:${PORT}/comparar`);
});

