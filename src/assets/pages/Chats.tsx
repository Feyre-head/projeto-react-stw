// =========================
// src/pages/Chats.tsx
// =========================
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";


export default function Chats({ matches, chatAberto, onSelectChat, historicoChats, mensagem, setMensagem, onEnviar }: any) {
    return (
        <div className="grid md:grid-cols-3 gap-4">
            <Card className="md:col-span-1 rounded-2xl">
                <CardHeader>
                    <CardTitle>Conversas</CardTitle>
                    <CardDescription>Selecione um match para conversar</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    {matches.map((m: any) => (
                        <button
                            key={m.id}
                            onClick={() => onSelectChat(m)}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl border ${chatAberto?.id === m.id ? "bg-gray-100" : "bg-white hover:bg-gray-50"}`}
                        >
                            <div className="w-10 h-10 rounded-xl bg-gray-100 grid place-items-center text-xl">
                                <span role="img" aria-label="foto">{m.fotoEmoji}</span>
                            </div>
                            <div className="flex-1 text-left">
                                <div className="text-sm font-medium">{m.nome}</div>
                                <div className="text-xs text-gray-500 line-clamp-1">{(historicoChats[m.id] || []).slice(-1)[0]?.text || m.ultimoMsg || "Comece a conversa"}</div>
                            </div>
                        </button>
                    ))}
                </CardContent>
            </Card>


            <Card className="md:col-span-2 rounded-2xl">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MessageSquare className="w-5 h-5" /> Chat
                    </CardTitle>
                    <CardDescription>
                        {chatAberto ? (
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-gray-100 grid place-items-center text-lg">
                                    <span role="img" aria-label="foto">{chatAberto.fotoEmoji}</span>
                                </div>
                                Conversando com <strong className="ml-1">{chatAberto.nome}</strong>
                            </div>
                        ) : "Selecione um match na lista ao lado."}
                    </CardDescription>
                </CardHeader>
                <CardContent className="h-[380px] overflow-y-auto space-y-3">
                    {!chatAberto ? (
                        <div className="h-full grid place-items-center text-sm text-gray-500">Nenhuma conversa selecionada.</div>
                    ) : (
                        <div className="flex flex-col gap-2">
                            {(historicoChats[chatAberto.id] || []).map((msg: any, idx: number) => (
                                <div key={idx} className={`max-w-[80%] p-2 rounded-2xl border text-sm ${msg.from === 'you' ? "self-end bg-gray-100" : "self-start bg-white"}`}>
                                    <div>{msg.text}</div>
                                    <div className="text-[10px] text-gray-500 mt-1">{msg.at}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
                <CardFooter>
                    <div className="flex items-center gap-2 w-full">
                        <Input
                            placeholder={chatAberto ? `Mensagem para ${chatAberto.nome}…` : "Selecione um match para escrever"}
                            disabled={!chatAberto}
                            value={mensagem}
                            onChange={(e) => setMensagem(e.target.value)}
                            onKeyDown={(e) => { if (e.key === "Enter") onEnviar(); }}
                        />
                        <Button onClick={onEnviar} disabled={!chatAberto}>Enviar</Button>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}