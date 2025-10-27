// tworzenie zmiennych
// const, let (var - nie korzystać)

let imie = ""
let nazwisko = ""

function wypiszImieNazwisko() { // Camel Case
    console.log(nazwisko)
    alert(imie)
}

let numerZDziennika = ""
const jakasLiczba = 150

function suma() {
    const wynik = numerZDziennika + jakasLiczba
    console.log(wynik)
}

function pobierzWartosci() {
    imie = prompt("Podaj swoje imie")
    nazwisko = prompt("Podaj swoje nazwisko")
    numerZDziennika = prompt("Podaj swój numer z dziennika")

    console.log(imie, nazwisko, numerZDziennika)
}