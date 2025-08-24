// =========================
// src/data/mock.ts
// =========================
import type { Perfil, Usuario } from "./data/types"; // ✅ certo


export const CURRENT_USER: Usuario = {
id: "you",
nome: "Inara",
curso: "Sistemas de Informação",
universidade: "UFPR",
cidade: "Curitiba",
orcamento: 1200,
bio: "Fã de café, código limpo e plantas. Procuro apê perto do campus. 🚲",
interesses: ["silencioso", "pet-friendly", "perto do ônibus", "internet rápida"],
};


export const MOCK_PERFIS: Perfil[] = [
{ id: "p1", nome: "Mariana", idade: 22, curso: "Arquitetura", universidade: "UFPR", cidade: "Curitiba", bairro: "Centro", orcamento: 1100, fotoEmoji: "🧑‍🎨", bio: "Amo plantas, luz natural e organização. Trabalho como estagiária.", interesses: ["pet-friendly", "perto do ônibus", "organização"], compat: 86 },
{ id: "p2", nome: "Lucas", idade: 23, curso: "Eng. Elétrica", universidade: "UTFPR", cidade: "Curitiba", bairro: "Rebouças", orcamento: 900, fotoEmoji: "🧑‍🔧", bio: "Curto trilhas, guitarra e cozinhar. Não fumo.", interesses: ["silencioso", "mercado perto", "internet rápida"], compat: 74 },
{ id: "p3", nome: "Ana", idade: 21, curso: "Direito", universidade: "UFPR", cidade: "Curitiba", bairro: "Juvevê", orcamento: 1300, fotoEmoji: "🧑‍⚖️", bio: "Rotina regrada, madrugo para estudar. Gosto de lugares silenciosos.", interesses: ["silencioso", "academia perto", "perto do ônibus"], compat: 92 },
{ id: "p4", nome: "Rafael", idade: 24, curso: "Design", universidade: "PUCPR", cidade: "Curitiba", bairro: "Batel", orcamento: 1500, fotoEmoji: "🧑‍💻", bio: "Freela de UI/UX, tranquilo e organizado. Topo dividir streaming.", interesses: ["coworking perto", "pet-friendly", "internet rápida"], compat: 68 },
];