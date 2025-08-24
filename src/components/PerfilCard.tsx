// =========================
// src/components/PerfilCard.tsx
// =========================
// imports corretos
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";         // ✅ este Badge
import { Progress } from "@/components/ui/progress";
import { GraduationCap, MapPin, Wallet, Heart } from "lucide-react"; // ícones ok
import CompatBadge from "./CompactBadge";



export default function PerfilCard({ perfil, onVer, onMatch }: any) {
    return (
        <Card className="rounded-2xl shadow-md border border-gray-200">
            <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gray-100 grid place-items-center text-2xl">
                        <span role="img" aria-label="foto">{perfil.fotoEmoji}</span>
                    </div>
                    <div>
                        <CardTitle className="text-lg">{perfil.nome} • {perfil.idade}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                            <GraduationCap className="w-4 h-4" /> {perfil.curso} · {perfil.universidade}
                        </CardDescription>
                    </div>
                </div>
                <CompatBadge value={perfil.compat} />
            </CardHeader>
            <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                    <MapPin className="w-4 h-4" /> {perfil.cidade} • {perfil.bairro}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Wallet className="w-4 h-4" /> Orçamento: R$ {perfil.orcamento}
                </div>
                <p className="text-sm text-gray-800">{perfil.bio}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                    {perfil.interesses.map((i: string) => (
                        <Badge key={i} variant="secondary" className="rounded-full">{i}</Badge>
                    ))}
                </div>
                <div className="pt-3">
                    <Progress value={perfil.compat} className="h-2" />
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={() => onVer(perfil)}>Ver perfil</Button>
                <Button onClick={() => onMatch(perfil)} className="gap-2"><Heart className="w-4 h-4" /> Dar match</Button>
            </CardFooter>
        </Card>
    );
}