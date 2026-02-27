// 1. Mi az osztály?
//Objektumok létrehozására szolgáló sablon, amely egységbe fogja a belőle létrehozott objektumok közös tulajdonságait és metódusait.

//2. Mi a példányosítás?
//Az a folyamat, amely az osztály definíció alapján egy egyedi, konkrét objektumot hoz létre a memóriában a new kulcsszóval

//3. Mi a kapcsolat az osztály és a példány között?
//Az osztály egy absztrakt tervrajz vagy típusdefiníció, a példány pedig egy létrehozott konkrét objektum megvalósulása a memóriában a tervrajz alapján. Az osztályból bármennyi létrehozható.

//4. Mi a higher order function?
//Egy olyan függvény, mely paraméterkénet egy függvényt vár el, és visszatérési értéke is egy függvény.

//5. Mit nevezünk callbacknek?
//Azt a függvényt, amely egy másik függvény bemeneti paraméterében adunk meg, a saját futása során egy adott pontban meghívjuk azt.

//6. Mit ír ki az alábbi program?

// const foo = (a,b, callback) => {
//  const c = 1;
//  const result = callback(a,b)+1;
//  return { er:result }
// }
// const result = foo("1", "2", (szam1, szam2) => {return szam1+szam2});
// console.log(result.result);
// console.log(result.er)

//Kiírása:
//undefined
//121

//7. Hogyan módosítaná a programot, hogy short hand property alkalmazásával a visszatérési objektum result tulajdonsága tartalmazza kiszámított eredményt?
// const foo = (a,b, callback) => {
//  const c = 1;
//  const result = callback(a,b)+1;
//  return { result } Itt
// }
// const result = foo("1", "2", (szam1, szam2) => {return szam1+szam2});
// console.log(result.result);
// console.log(result.er)

//8. Hogyan tudná destructing alkalmazásával létrehozni azt a változót, ami foo függvény visszatérési értékének result tulajdonságát tartalmazza?
//const { result } = foo("1", "2", (szam1, szam2) => {return szam1+szam2});

//9-10. Javítsa a programot, hogy abban az esetben ha a és b paraméter nagyobb 10-nél, akkor az eredmény objektum result tulajdonsága 0 értéket vegyen fel.
//Ha a két szám 0 és 10 között van, akkor az eredmény objektum result tulajdonsága a két szám összegét tartalmazza!

const foo = (a,b, callback) => {
    const numA = Number(a)
    const numB = Number(b)
    let result;

    if (numA > 10 && numB > 10)
    {
        result = 0
    }
    else if (numA >=0 && numA < 10 && numB >=0 && numB <10 )
    {
        result = callback(numA , numB)
    }
    // else
    // {
    //     result = callback(numA, numB) nem tudom, hogy kell, a feladatleírás alapján én úgy vélem ez nem kell
    // }
    return { result } 
}
const { result } = foo("-1", "-1", (szam1, szam2) => {return szam1+szam2});
console.log(result);