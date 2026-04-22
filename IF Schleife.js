function bewertePerson(person) {
    console.log("Auswertung für:", person.name);

    if (person.alter < 18) {
        console.log("→ Minderjährig");
    } else if (person.alter >= 18 && person.alter < 65) {
        console.log("→ Erwachsen");
    } else {
        console.log("→ Senior");
    }


    if (person.einkommen > 5000) {
        console.log("→ Hohes Einkommen");
    } else if (person.einkommen > 2000) {
        console.log("→ Mittleres Einkommen");
    } else {
        console.log("→ Niedriges Einkommen");
    }


    if (person.beruf === "Entwickler") {
        console.log("→ Arbeitet in der IT");
    } else if (person.beruf === "Lehrer") {
        console.log("→ Arbeitet im Bildungswesen");
    } else {
        console.log("→ Anderer Beruf");
    }

    if (person.alter > 18 && person.einkommen > 3000) {
        console.log("→ Finanzielle Stabilität wahrscheinlich");
    }

    if (person.alter < 25 || person.beruf === "Student") {
        console.log("→ Wahrscheinlich in Ausbildung");
    }


    if (person.hatAuto) {
        console.log("→ Besitzt ein Auto");

        if (person.autoWert > 20000) {
            console.log("→ Hochwertiges Auto");
        } else {
            console.log("→ Standardfahrzeug");
        }
    } else {
        console.log("→ Kein Auto vorhanden");
    }

    console.log("---------------------------");
}


const personen = [
    {
        name: "Max",
        alter: 17,
        einkommen: 500,
        beruf: "Student",
        hatAuto: false
    },
    {
        name: "Anna",
        alter: 30,
        einkommen: 3200,
        beruf: "Entwickler",
        hatAuto: true,
        autoWert: 25000
    },
    {
        name: "Peter",
        alter: 70,
        einkommen: 1800,
        beruf: "Rentner",
        hatAuto: true,
        autoWert: 8000
    }
];


for (let i = 0; i < personen.length; i++) {
    bewertePerson(personen[i]);
}