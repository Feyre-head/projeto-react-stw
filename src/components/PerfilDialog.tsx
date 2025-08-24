// =========================
// src/components/PerfilDialog.tsx
// =========================
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge as UiBadge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { GraduationCap, MapPin, Wallet } from "lucide-react";
import CompatBadge from "@/components/CompactBadge"

export default function PerfilDialog({ open, onOpenChange, perfil, onMatch }: any) {
    if (!perfil) return null;
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-gray-100 grid place-items-center text-2xl">
                                <span role="img" aria-label="foto">{perfil.fotoEmoji}</span>
                            </div>
                            <div>
                                {perfil.nome} • {perfil.idade}
                                <div className="text-sm text-gray-500 flex items-center gap-2"><GraduationCap className="w-4 h-4" /> {perfil.curso} · {perfil.universidade}</div>
                            </div>
                        </div>
                        <CompatBadge value={perfil.compat} />
                    </DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-700"><MapPin className="w-4 h-4" /> {perfil.cidade} • {perfil.bairro}</div>
                    <div className="flex items-center gap-2 text-sm text-gray-700"><Wallet className="w-4 h-4" /> Orçamento: R$ {perfil.orcamento}</div>
                    <p className="text-sm text-gray-800">{perfil.bio}</p>
                    <div className="flex flex-wrap gap-2">
                        {perfil.interesses.map((i: string) => (
                            <UiBadge key={i} variant="secondary" className="rounded-full">
                                {i}
                            </UiBadge>
                        ))}
                    </div>
                    <Progress value={perfil.compat} className="h-2" />
                </div>
                <DialogFooter className="gap-2 sm:gap-0">
                    <button className="btn btn-outline" onClick={() => onOpenChange(false)}>Fechar</button>
                    <button className="btn" onClick={() => onMatch(perfil)}>Dar match</button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}