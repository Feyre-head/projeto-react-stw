// =========================
// src/pages/Matches.tsx
// =========================
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import CompatBadge from "@/components/CompactBadge";
import EmptyState from "@/components/EmptyState";


export default function Matches({ matches, onAbrirChat, onRemover }: any) {
    if (!matches.length) {
        return (
            <EmptyState
                icon={() => <span>💗</span>}
                title="Você ainda não tem matchs"
                subtitle="Quando você der like em alguém compatível, o match aparece aqui."
            />
        );
    }
    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matches.map((m: any) => (
                <Card key={m.id} className="rounded-2xl">
                    <CardHeader className="flex flex-row items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-gray-100 grid place-items-center text-2xl">
                                <span role="img" aria-label="foto">{m.fotoEmoji}</span>
                            </div>
                            <div>
                                <CardTitle className="text-base">{m.nome}</CardTitle>
                                <CardDescription className="text-xs flex items-center gap-1"><MapPin className="w-3 h-3" /> {m.bairro}</CardDescription>
                            </div>
                        </div>
                        <CompatBadge value={m.compat} />
                    </CardHeader>
                    <CardContent className="text-sm text-gray-700">{m.bio}</CardContent>
                    <CardFooter className="flex justify-between">
                        <Button variant="outline" onClick={() => onAbrirChat(m)}>Abrir chat</Button>
                        <Button variant="secondary" onClick={() => onRemover(m.id)}>Remover</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}