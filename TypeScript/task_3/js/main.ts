// Import des types
import type { RowID, RowElement } from './interface';
// Import des fonctions CRUD
import * as CRUD from './crud';

const row: RowElement = {
    firstName: "Guillaume",
    lastName: "Salva"
};

// Appel de la fonction insertRow
const newRowID: RowID = CRUD.insertRow(row);

// Mise à jour avec un age
const updatedRow: RowElement = { 
    ...row, 
    age: 23,
};

// Appel de la fonction updateRow
CRUD.updateRow(newRowID, updatedRow);

// Appel de la fonction deleteRow
CRUD.deleteRow(newRowID);
