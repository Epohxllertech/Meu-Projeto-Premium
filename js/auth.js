/**
 * SISTEMA PREMIUM - MÓDULO DE AUTENTICAÇÃO
 * Responsável por Login, Cadastro e Segurança
 */

import { 
    initializeApp 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import { 
    getAuth, 
    signInWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged, 
    createUserWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// ⚠️ COLE SUAS CHAVES DO FIREBASE AQUI ⚠️
const firebaseConfig = {
apiKey: "AIzaSyCa8LgXbAbfcj3eaLjnJQnUoxARvg4yoIU",
authDomain: "premium-system-23630.firebaseapp.com",
projectId: "premium-system-23630",
storageBucket: "premium-system-23630.firebasestorage.app",
messagingSenderId: "332901283786",
appId: "1:332901283786:web:fe50b2d96aa07263dec133"
};

// Inicializando o Firebase (Apenas UMA VEZ)
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 🚀 Função de Cadastro
export async function registerUser(email, password) {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        console.log("Usuário cadastrado:", userCredential.user.uid);
        return userCredential.user;
    } catch (error) {
        console.error("Erro no cadastro:", error.code);
        if (error.code === 'auth/email-already-in-use') {
            alert("Este e-mail já está sendo usado por outra conta!");
        } else {
            alert("Erro ao criar conta: " + error.message);
        }
        throw error;
    }
}

// 🔑 Função de Login
export async function loginUser(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log("Usuário autenticado:", userCredential.user.uid);
        return userCredential.user;
    } catch (error) {
        console.error("Erro no login:", error.code);
        alert("Erro ao entrar: Verifique seu e-mail e senha!");
        throw error;
    }
}

// 🚪 Função de Logout
export function logoutUser() {
    signOut(auth).then(() => {
        window.location.href = 'index.html';
    });
}

// 🛡️ Verificador de Sessão
export function checkAuth(callback) {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            callback(user);
        } else {
            window.location.href = 'index.html';
        }
    });
}
