// =========================
import { useMemo, useState } from "react";
import { Search, X, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import PerfilCard from "@/components/PerfilCard";
import PerfilDialog from "@/components/PerfilDialog";
import EmptyState from "@/components/EmptyState";
import { MOCK_PERFIS } from "@/mock";


export default function Discover({ onMatch }: { onMatch: (p: any) => void }) {
    const [busca, setBusca] = useState("");
    const [filtro, setFiltro] = useState({ cidade: "", curso: "", minCompat: 0 });
    const [perfilAberto, setPerfilAberto] = useState<any | null>(null);
    const [dialogOpen, setDialogOpen] = useState(false);


    const filtrados = useMemo(() => {
        return MOCK_PERFIS
            .filter((p) =>
                [p.nome, p.curso, p.universidade, p.cidade, p.bairro, p.bio].join(" ").toLowerCase().includes(busca.toLowerCase())
            )
            .filter((p) => (filtro.cidade ? p.cidade === filtro.cidade : true))
            .filter((p) => (filtro.curso ? p.curso === filtro.curso : true))
            .filter((p) => p.compat >= (filtro.minCompat || 0))
            .sort((a, b) => b.compat - a.compat);
    }, [busca, filtro]);


    return (
        <div>
            <Card className="rounded-2xl">
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-3">
                        <div className="flex-1 flex items-center gap-2">
                            <Search className="w-4 h-4 text-gray-500" />
                            <Input placeholder="Buscar por nome, curso, bairro..." value={busca} onChange={(e) => setBusca(e.target.value)} />
                        </div>
                        <div className="flex gap-2">
                            <div className="grid grid-cols-3 gap-2">
                                <Input placeholder="Cidade" value={filtro.cidade} onChange={(e) => setFiltro({ ...filtro, cidade: e.target.value })} />
                                <Input placeholder="Curso" value={filtro.curso} onChange={(e) => setFiltro({ ...filtro, curso: e.target.value })} />
                                <Input type="number" placeholder="Compat. mínima (%)" value={filtro.minCompat || ""} onChange={(e) => setFiltro({ ...filtro, minCompat: Number(e.target.value || 0) })} />
                            </div>
                            <button onClick={() => setFiltro({ cidade: "", curso: "", minCompat: 0 })} className="btn btn-outline whitespace-nowrap"><X className="w-4 h-4" /> Limpar</button>
                        </div>
                    </div>
                </CardContent>
            </Card>


            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                {filtrados.map((p) => (
                    <PerfilCard key={p.id} perfil={p} onVer={(perfil: any) => { setPerfilAberto(perfil); setDialogOpen(true); }} onMatch={onMatch} />
                ))}
            </div>


            {filtrados.length === 0 && (
                <div className="mt-6">
                    <EmptyState icon={Filter} title="Nenhum perfil encontrado" subtitle="Tente ajustar os filtros ou ampliar sua busca." />
                </div>
            )}


            <PerfilDialog open={dialogOpen} onOpenChange={setDialogOpen} perfil={perfilAberto} onMatch={onMatch} />
        </div>
    );
}