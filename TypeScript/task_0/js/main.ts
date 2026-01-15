// Définition de l'interface Student
// Elle décrit la structure d'un étudiant

interface Student {
    firstName: string
    lastName: string
    age: number
    location: string
}

// Création de deux étudiants respectant l'interface
let student1: Student = {
    firstName: "",
    lastName: "",
    age: 20,
    location: "" 
};

let student2: Student = {
    firstName: "",
    lastName: "",
    age: 0,
    location: "" 
};


// Tableau typé contenant des étudiants
const studentList : Student[] = [student1, student2]

// Récupération du tableau HTML par son id
const table = document.getElementById("studentTable");

// Vérification que le tableau existe bien dans le DOM
if (table) {
    // Parcours de la liste des étudiants
    studentList.forEach(student => {
        
        // Création d'une ligne de tableau
        const row = document.createElement('tr');
        
        // Création des cellules
        const nameCell = document.createElement('td');
        const locationCell = document.createElement('td');

        // Ajout du contenu texte dans les cellules
        nameCell.textContent = student.firstName;
        locationCell.textContent = student.location;
        
        // Ajout des cellules à la ligne
        row.appendChild(nameCell);
        row.appendChild(locationCell);

        // Ajout de la ligne au tableau
        table.appendChild(row); 
    });

    // Ajout du tableau au body du document
    document.body.appendChild(table);
}
