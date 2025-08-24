// =========================
// src/pages/Profile.tsx
// =========================
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { GraduationCap, MapPin, Wallet, Star } from "lucide-react";
import { CURRENT_USER } from "@/mock";


export default function Profile() {
    return (
        <div className="grid md:grid-cols-3 gap-4">
            <Card className="md:col-span-1 rounded-2xl">
                <CardContent className="p-6 space-y-4">
                    <div className="w-24 h-24 rounded-2xl bg-gray-100 grid place-items-center text-5xl mx-auto">🧑‍💻</div>
                    <div className="text-center">
                        <h3 className="text-lg font-semibold">{CURRENT_USER.nome}</h3>
                        <p className="text-sm text-gray-600 flex items-center justify-center gap-1"><GraduationCap className="w-4 h-4" /> {CURRENT_USER.curso}</p>
                        <p className="text-sm text-gray-600 flex items-center justify-center gap-1"><MapPin className="w-4 h-4" /> {CURRENT_USER.cidade}</p>
                    </div>
                    <Separator />
                    <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2"><Wallet className="w-4 h-4" /> Orçamento: R$ {CURRENT_USER.orcamento}</div>
                        <div className="flex items-center gap-2"><Star className="w-4 h-4" /> Preferências</div>
                        <div className="flex flex-wrap gap-2">
                            {CURRENT_USER.interesses.map((i) => <Badge key={i} variant="secondary" className="rounded-full">{i}</Badge>)}
                        </div>
                    </div>
                </CardContent>
            </Card>


            <Card className="md:col-span-2 rounded-2xl">
                <CardHeader>
                    <CardTitle>Sobre mim</CardTitle>
                    <CardDescription>Informações gerais e como você se descreve.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="text-sm text-gray-800">{CURRENT_USER.bio}</div>
                    <div className="grid sm:grid-cols-2 gap-3 text-sm">
                        <div className="p-3 rounded-xl bg-gray-50 border flex items-center gap-2"><MapPin className="w-4 h-4" /> Prefiro ficar perto de: <strong className="ml-1">{CURRENT_USER.universidade}</strong></div>
                        <div className="p-3 rounded-xl bg-gray-50 border flex items-center gap-2"><Wallet className="w-4 h-4" /> Faixa de aluguel até: <strong className="ml-1">R$ {CURRENT_USER.orcamento}</strong></div>
                    </div>
                    <p className="text-xs text-gray-500">* Edição de perfil não implementada neste protótipo.</p>
                </CardContent>
            </Card>
        </div>
    );
}