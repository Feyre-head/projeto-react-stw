import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Building2, Search, UserRound, Users2, MessageSquare } from "lucide-react";
import Discover from "./assets/pages/Discover";
import Profile from "./assets/pages/Profile";
import Matches from "./assets/pages/Matches";
import Chats from "./assets/pages/Chats";


export default function App() {
  const [tab, setTab] = useState("descobrir");
  const [matches, setMatches] = useState<any[]>([]);
  const [chatAberto, setChatAberto] = useState<any | null>(null);
  const [mensagem, setMensagem] = useState("");
  const [historicoChats, setHistoricoChats] = useState<Record<string, { from: string; text: string; at: string }[]>>({});


  function handleMatch(perfil: any) {
    if (!matches.find((m) => m.id === perfil.id)) {
      setMatches((m) => [{ ...perfil, ultimoMsg: "Oi! Vi que também curte lugar silencioso." }, ...m]);
      setHistoricoChats((h) => ({
        ...h,
        [perfil.id]: [
          ...(h[perfil.id] || []),
          { from: perfil.id, text: "Oi! Vi que também curte lugar silencioso.", at: new Date().toLocaleTimeString() },
        ],
      }));
    }
  }


  function handleEnviarMensagem() {
    if (!chatAberto || !mensagem.trim()) return;
    const id = chatAberto.id;
    setHistoricoChats((h) => ({
      ...h,
      [id]: [...(h[id] || []), { from: 'you', text: mensagem.trim(), at: new Date().toLocaleTimeString() }],
    }));
    setMensagem("");
  }


  return (
    <div className="w-full min-h-[100dvh] bg-gradient-to-b from-white to-gray-50">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <Building2 className="w-6 h-6" />
          <h1 className="text-xl font-bold">RoomieMatch • Universitários</h1>
        </div>
      </header>


      <main className="max-w-6xl mx-auto p-4 pb-24">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="grid grid-cols-4 w-full rounded-2xl">
            <TabsTrigger value="descobrir" className="gap-2"><Search className="w-4 h-4" /> Encontrar</TabsTrigger>
            <TabsTrigger value="perfil" className="gap-2"><UserRound className="w-4 h-4" /> Meu perfil</TabsTrigger>
            <TabsTrigger value="matches" className="gap-2"><Users2 className="w-4 h-4" /> Meus matchs</TabsTrigger>
            <TabsTrigger value="chats" className="gap-2"><MessageSquare className="w-4 h-4" /> Chats</TabsTrigger>
          </TabsList>


          <TabsContent value="descobrir" className="mt-4">
            <Discover onMatch={(p: any) => handleMatch(p)} />
          </TabsContent>


          <TabsContent value="perfil" className="mt-4">
            <Profile />
          </TabsContent>


          <TabsContent value="matches" className="mt-4">
            <Matches
              matches={matches}
              onAbrirChat={(m: any) => { setChatAberto(m); setTab('chats'); }}
              onRemover={(id: string) => setMatches((list) => list.filter((x) => x.id !== id))}
            />
          </TabsContent>


          <TabsContent value="chats" className="mt-4">
            <Chats
              matches={matches}
              chatAberto={chatAberto}
              onSelectChat={(m: any) => setChatAberto(m)}
              historicoChats={historicoChats}
              mensagem={mensagem}
              setMensagem={setMensagem}
              onEnviar={handleEnviarMensagem}
            />
          </TabsContent>
        </Tabs>
      </main>


      <footer className="max-w-6xl mx-auto p-6 text-xs text-gray-500">
        Protótipo estático — sem backend. Componentes e layout prontos para evoluir.
      </footer>
    </div>
  );
}