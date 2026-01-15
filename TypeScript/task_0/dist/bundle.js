/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/*!********************!*\
  !*** ./js/main.ts ***!
  \********************/

// Définition de l'interface Student
// Elle décrit la structure d'un étudiant
// Création de deux étudiants respectant l'interface
var student1 = {
    firstName: "",
    lastName: "",
    age: "20",
    location: ""
};
var student2 = {
    firstName: "",
    lastName: "",
    age: 0,
    location: ""
};
// Tableau typé contenant des étudiants
var studentList = [student1, student2];
// Récupération du tableau HTML par son id
var table = document.getElementById("studentTable");
// Vérification que le tableau existe bien dans le DOM
if (table) {
    // Parcours de la liste des étudiants
    studentList.forEach(function (student) {
        // Création d'une ligne de tableau
        var row = document.createElement('tr');
        // Création des cellules
        var nameCell = document.createElement('td');
        var locationCell = document.createElement('td');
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

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnVuZGxlLmpzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUFBLG9DQUFvQztBQUNwQyx5Q0FBeUM7QUFTekMsb0RBQW9EO0FBQ3BELElBQUksUUFBUSxHQUFZO0lBQ3BCLFNBQVMsRUFBRSxFQUFFO0lBQ2IsUUFBUSxFQUFFLEVBQUU7SUFDWixHQUFHLEVBQUUsSUFBSTtJQUNULFFBQVEsRUFBRSxFQUFFO0NBQ2YsQ0FBQztBQUVGLElBQUksUUFBUSxHQUFZO0lBQ3BCLFNBQVMsRUFBRSxFQUFFO0lBQ2IsUUFBUSxFQUFFLEVBQUU7SUFDWixHQUFHLEVBQUUsQ0FBQztJQUNOLFFBQVEsRUFBRSxFQUFFO0NBQ2YsQ0FBQztBQUdGLHVDQUF1QztBQUN2QyxJQUFNLFdBQVcsR0FBZSxDQUFDLFFBQVEsRUFBRSxRQUFRLENBQUM7QUFFcEQsMENBQTBDO0FBQzFDLElBQU0sS0FBSyxHQUFHLFFBQVEsQ0FBQyxjQUFjLENBQUMsY0FBYyxDQUFDLENBQUM7QUFFdEQsc0RBQXNEO0FBQ3RELElBQUksS0FBSyxFQUFFO0lBQ1AscUNBQXFDO0lBQ3JDLFdBQVcsQ0FBQyxPQUFPLENBQUMsaUJBQU87UUFFdkIsa0NBQWtDO1FBQ2xDLElBQU0sR0FBRyxHQUFHLFFBQVEsQ0FBQyxhQUFhLENBQUMsSUFBSSxDQUFDLENBQUM7UUFFekMsd0JBQXdCO1FBQ3hCLElBQU0sUUFBUSxHQUFHLFFBQVEsQ0FBQyxhQUFhLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDOUMsSUFBTSxZQUFZLEdBQUcsUUFBUSxDQUFDLGFBQWEsQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUVsRCwyQ0FBMkM7UUFDM0MsUUFBUSxDQUFDLFdBQVcsR0FBRyxPQUFPLENBQUMsU0FBUyxDQUFDO1FBQ3pDLFlBQVksQ0FBQyxXQUFXLEdBQUcsT0FBTyxDQUFDLFFBQVEsQ0FBQztRQUU1QyxnQ0FBZ0M7UUFDaEMsR0FBRyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsQ0FBQztRQUMxQixHQUFHLENBQUMsV0FBVyxDQUFDLFlBQVksQ0FBQyxDQUFDO1FBRTlCLCtCQUErQjtRQUMvQixLQUFLLENBQUMsV0FBVyxDQUFDLEdBQUcsQ0FBQyxDQUFDO0lBQzNCLENBQUMsQ0FBQyxDQUFDO0lBRUgsdUNBQXVDO0lBQ3ZDLFFBQVEsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLEtBQUssQ0FBQyxDQUFDO0NBQ3BDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdHlwZXNjcmlwdF9kZXBlbmRlbmNpZXMvLi9qcy9tYWluLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIETDqWZpbml0aW9uIGRlIGwnaW50ZXJmYWNlIFN0dWRlbnRcbi8vIEVsbGUgZMOpY3JpdCBsYSBzdHJ1Y3R1cmUgZCd1biDDqXR1ZGlhbnRcblxuaW50ZXJmYWNlIFN0dWRlbnQge1xuICAgIGZpcnN0TmFtZTogc3RyaW5nXG4gICAgbGFzdE5hbWU6IHN0cmluZ1xuICAgIGFnZTogbnVtYmVyXG4gICAgbG9jYXRpb246IHN0cmluZ1xufVxuXG4vLyBDcsOpYXRpb24gZGUgZGV1eCDDqXR1ZGlhbnRzIHJlc3BlY3RhbnQgbCdpbnRlcmZhY2VcbmxldCBzdHVkZW50MTogU3R1ZGVudCA9IHtcbiAgICBmaXJzdE5hbWU6IFwiXCIsXG4gICAgbGFzdE5hbWU6IFwiXCIsXG4gICAgYWdlOiBcIjIwXCIsXG4gICAgbG9jYXRpb246IFwiXCIgXG59O1xuXG5sZXQgc3R1ZGVudDI6IFN0dWRlbnQgPSB7XG4gICAgZmlyc3ROYW1lOiBcIlwiLFxuICAgIGxhc3ROYW1lOiBcIlwiLFxuICAgIGFnZTogMCxcbiAgICBsb2NhdGlvbjogXCJcIiBcbn07XG5cblxuLy8gVGFibGVhdSB0eXDDqSBjb250ZW5hbnQgZGVzIMOpdHVkaWFudHNcbmNvbnN0IHN0dWRlbnRMaXN0IDogU3R1ZGVudFtdID0gW3N0dWRlbnQxLCBzdHVkZW50Ml1cblxuLy8gUsOpY3Vww6lyYXRpb24gZHUgdGFibGVhdSBIVE1MIHBhciBzb24gaWRcbmNvbnN0IHRhYmxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzdHVkZW50VGFibGVcIik7XG5cbi8vIFbDqXJpZmljYXRpb24gcXVlIGxlIHRhYmxlYXUgZXhpc3RlIGJpZW4gZGFucyBsZSBET01cbmlmICh0YWJsZSkge1xuICAgIC8vIFBhcmNvdXJzIGRlIGxhIGxpc3RlIGRlcyDDqXR1ZGlhbnRzXG4gICAgc3R1ZGVudExpc3QuZm9yRWFjaChzdHVkZW50ID0+IHtcbiAgICAgICAgXG4gICAgICAgIC8vIENyw6lhdGlvbiBkJ3VuZSBsaWduZSBkZSB0YWJsZWF1XG4gICAgICAgIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3RyJyk7XG4gICAgICAgIFxuICAgICAgICAvLyBDcsOpYXRpb24gZGVzIGNlbGx1bGVzXG4gICAgICAgIGNvbnN0IG5hbWVDZWxsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgndGQnKTtcbiAgICAgICAgY29uc3QgbG9jYXRpb25DZWxsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgndGQnKTtcblxuICAgICAgICAvLyBBam91dCBkdSBjb250ZW51IHRleHRlIGRhbnMgbGVzIGNlbGx1bGVzXG4gICAgICAgIG5hbWVDZWxsLnRleHRDb250ZW50ID0gc3R1ZGVudC5maXJzdE5hbWU7XG4gICAgICAgIGxvY2F0aW9uQ2VsbC50ZXh0Q29udGVudCA9IHN0dWRlbnQubG9jYXRpb247XG4gICAgICAgIFxuICAgICAgICAvLyBBam91dCBkZXMgY2VsbHVsZXMgw6AgbGEgbGlnbmVcbiAgICAgICAgcm93LmFwcGVuZENoaWxkKG5hbWVDZWxsKTtcbiAgICAgICAgcm93LmFwcGVuZENoaWxkKGxvY2F0aW9uQ2VsbCk7XG5cbiAgICAgICAgLy8gQWpvdXQgZGUgbGEgbGlnbmUgYXUgdGFibGVhdVxuICAgICAgICB0YWJsZS5hcHBlbmRDaGlsZChyb3cpOyBcbiAgICB9KTtcblxuICAgIC8vIEFqb3V0IGR1IHRhYmxlYXUgYXUgYm9keSBkdSBkb2N1bWVudFxuICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQodGFibGUpO1xufVxuIl0sIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==