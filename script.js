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

function zadanieDodatkowe() {
    const a = parseInt(prompt("Podaj liczbę")) // zapytaj usera o liczbę

    // console.log(a + a)
    const b = parseInt(prompt("Podaj drugą liczbę")) // zapytaj usera o drugą liczbę

    const operacja = prompt("Podaj operację (+, -, *, /)") // zapytaj usera o operacje (+, -, *, /) 

    if (operacja === "+") {
        console.log(a + b)
    }
    if (operacja === "-") {
        console.log(a - b)
    }

    // dokończ samodzielnie
    console.log(a * b)
    console.log(a / b)
}