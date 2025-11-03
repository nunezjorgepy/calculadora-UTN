/* Calcula promedio
let acumulador = 0
let peticiones = 3
for (let contador = 1; contador <= peticiones; contador= contador + 1){
    let numero = prompt('Ingrese un número ' + contador)
    while (!numero || isNaN(numero)){
        alert('Número inválido')
        numero = prompt('Ingresa un número');
    }
    acumulador = acumulador + Number(numero)
}
let promedio = acumulador / peticiones
console.log(Number(promedio))
 */

/* 
Calculadora 2.0
- Solicitar una operacion:
    - '+' | 'sumar'
        - Solicita 2 numeros y los suma
    - '-' | 'restar'
        - Solicita 2 numeros y los resta
    - '*' | 'multiplicar'
        - Solicita 2 numeros y los multiplica
    - '/' | 'dividir'
        - Solicita 2 numeros y los divide
    - 'promediar'
        - Solicita la cantidad de numeros a promediar
        - Promedia (Solicita la cantidad de numeros, los acumula y los divide por la cantidad)
    - 'iva'
        - Solicita un numero 
        - Calcula el 21% de ese numero
*/

let operacion = prompt('Ingrese un tipo de operación: +, -, *, /, promediar o iva')
while(operacion !== '+' && operacion !== 'sumar'
        && operacion !== '-'  && operacion !== 'restar'
        && operacion !== '*'  && operacion !== 'multiplicar'
        && operacion !== '/' && operacion !== 'dividir'
        && operacion !== 'promediar' && operacion !== 'iva'
){
    alert('Operación inválida.')
    operacion = prompt('Ingrese un tipo de operación: +, -, *, /, promediar o iva')
}

let resultado;

if (operacion === 'promediar'){
    let peticiones = prompt('Ingrese la cantidad de números a ingresar: ');
    while (!peticiones || isNaN(peticiones) || peticiones === '0') {
        alert('Número inválido o 0');
        peticiones = prompt('Ingrese la cantidad de números a ingresar: ');
    }
    let acumulador = 0;
    for (let i = 1; i <= peticiones; i = i + 1){
        let numero = prompt('Ingrese un número: ');
        while (!numero || isNaN(numero)) {
            alert('Número inválido');
            numero = prompt('Ingrese un número: ');
        }
        acumulador = acumulador + Number(numero);
    }
    resultado = acumulador / peticiones
    console.log('El promedio de los números ingresados es: ' + resultado);
}

else if (operacion === 'iva') {
    let numero = prompt('Ingrese un número');
    while (!numero || isNaN(numero)) {
        alert('Número inválido');
        numero = prompt('Ingrese un número: ');
    }
    resultado = Number(numero) * 0.21;
    console.log('El IVA de ' + numero + ' es ' + resultado );
}

else {
    let numero_1 = prompt('Ingrese un número ')
    while (!numero_1 || isNaN(numero_1)){
        alert('Número inválido')
        numero_1 = prompt('Ingrese un número ')
    }
    let numero_2 = prompt('Ingrese otro número ')
    while (!numero_2 || isNaN(numero_2)){
        alert('Número inválido')
        numero_2 = prompt('Ingrese otro número ')
    }
    while((operacion === 'dividir' || operacion === '/') && numero_2 === '0'){
        alert('No se puede dividir por 0');
        numero_2 = prompt('Ingrese otro número ')
    }
    
    numero_1 = Number(numero_1)
    numero_2 = Number(numero_2)
    
    if (operacion === '+' || operacion === 'sumar'){
        resultado = numero_1 + numero_2;
        console.log(String(numero_1) + ' ' + '+' + ' ' + String(numero_2) + ' = ' + resultado)
    }
    else if (operacion === '-' || operacion === 'restar'){
        resultado = numero_1 - numero_2;
        console.log(String(numero_1) + ' ' + '-' + ' ' + String(numero_2) + ' = ' + resultado)
    }
    else if (operacion === '*' || operacion === 'multiplicar'){
        resultado = numero_1 * numero_2;
        console.log(String(numero_1) + ' ' + '*' + ' ' + String(numero_2) + ' = ' + resultado)
    }
    else if (operacion === '/' || operacion === 'dividir'){
        resultado = numero_1 / numero_2;
        console.log(String(numero_1) + ' ' + '/' + ' ' + String(numero_2) + ' = ' + resultado)
    }    
}


/* FALTA PROMEDIAR */
