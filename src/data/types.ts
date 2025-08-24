export type Perfil = {
id: string;
nome: string;
idade: number;
curso: string;
universidade: string;
cidade: string;
bairro: string;
orcamento: number;
fotoEmoji: string;
bio: string;
interesses: string[];
compat: number;
};


export type Usuario = {
id: string;
nome: string;
curso: string;
universidade: string;
cidade: string;
orcamento: number;
bio: string;
interesses: string[];
};