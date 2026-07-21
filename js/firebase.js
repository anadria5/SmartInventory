// Importar Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Configuración de tu proyecto
const firebaseConfig = {

    apiKey: "AIzaSyB7Fi0_0divBQCezgBvqNp3j3tnIP4YChU",

    authDomain: "smartinventory-cbc61.firebaseapp.com",

    projectId: "smartinventory-cbc61",

    storageBucket: "smartinventory-cbc61.firebasestorage.app",

    messagingSenderId: "920582167397",

    appId: "1:920582167397:web:3bb03733bccc839a941f8c"

};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore
const db = getFirestore(app);

// Exportar la base de datos
export {
    db,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc
};