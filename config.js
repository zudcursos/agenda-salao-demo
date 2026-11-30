// ============================================================
//  CONFIGURAÇÃO DO SALÃO — edite só este arquivo para cada cliente
// ============================================================

// 1) Cole aqui o "firebaseConfig" do projeto Firebase DO SALÃO
//    (Firebase > Configurações do projeto > Seus apps > App da Web).
//    Enquanto apiKey começar com "COLE", o app roda em MODO DEMONSTRAÇÃO
//    (sem login, dados só no aparelho) — útil para mostrar a clientes.
export const FIREBASE = {
  apiKey: "COLE_AQUI",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// 2) E-mail da dona do salão, em letras minúsculas.
//    Precisa ser IGUAL ao e-mail escrito no arquivo firestore.rules.
export const DONA_EMAIL = "dona@exemplo.com";

// 3) Nome mostrado antes da configuração inicial (depois vale o da tela Configurações).
export const NOME_PADRAO = "Meu Salão";
