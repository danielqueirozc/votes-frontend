import { Sidebar } from "../sidebar";
import { ParticipantItem } from "./participant-item";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"

import { DialogNewParticipant } from "./dialog-new-participant";
import { useEffect, useState, type FormEvent } from "react"; // Importe FormEvent
import { useParticipants } from "@/context/use-participants";
import { useNavigate } from "react-router-dom";
import { UseVote } from "@/context/vote-context";
import { ArrowRight, UserPlus, Users } from "lucide-react";

export function Participants() {
    const [selectedParticipants, setSelectedParticipants] = useState<string[]>([])
    const [isCreatingVote, setIsCreatingVote] = useState(false)
    const [voteTitle, setVoteTitle] = useState('')

    const navigate = useNavigate()

    const { Create } = UseVote()

    const { participants, ListParticipants } = useParticipants()
    
    useEffect(() => {
        ListParticipants()
    }, [ListParticipants])

    async function handleCreateVote(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        setIsCreatingVote(true)

        if (selectedParticipants.length < 2 || selectedParticipants.length > 3) {
            alert('Você precisa selecionar entre 2 e 3 participantes para criar uma votação')
            setIsCreatingVote(false)

            return
        }

        if (!voteTitle.trim()) {
            alert('Por favor, digite um título para a votação')
            setIsCreatingVote(false)
            return
        }

        try {
            const { newVote } = await Create({ title: voteTitle, participantIds: selectedParticipants })
            
            alert('Votação criada com sucesso!')

            navigate(`/painel-votation/${newVote.id}`)
            
            setSelectedParticipants([])
            setVoteTitle('')
            
        } catch (error) {
            console.error("Erro detalhado ao criar votação:", error)
            alert('Erro ao criar votação. Verifique o console para mais detalhes')
        } finally {
            setIsCreatingVote(false)
        }
    }   

    function handleParticipantSelection(participantId: string) {
        setSelectedParticipants(prev => {
            // se o participante ja estiver na lista, remove ele quando clicar
            if (prev.includes(participantId)) {
                return prev.filter(id => id !== participantId)
            }

            // se o participante nao estiver na lista, adiciona ele
            if (prev.length < 3) {
                return [...prev, participantId]
            }

            alert('Você pode selecionar no máximo 3 participantes')

            return prev
        })
    }

    const selectedCount = selectedParticipants.length

    return (
        <div className="flex h-screen">
            <Sidebar />

            <main className="flex flex-1 flex-col overflow-hidden bg-[#F8F7FC]">
                <div className="flex flex-1 flex-col gap-8 overflow-auto p-10">
                    {/* Cabeçalho da página */}
                    <header className="flex items-end justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Participantes</h1>
                            <p className="mt-1 text-sm text-[#5D7285]">
                                {participants.length} {participants.length === 1 ? 'participante cadastrado' : 'participantes cadastrados'}
                                {' · '}
                                Selecione de 2 a 3 para criar uma votação
                            </p>
                        </div>

                        <Dialog>
                            <DialogTrigger asChild>
                                <button
                                    type="button"
                                    className="flex items-center gap-2 rounded-lg bg-[#D818A5] px-4 py-2.5 text-sm font-medium text-[#FAFAFA] shadow-sm cursor-pointer transition-colors hover:bg-[#C01694]"
                                >
                                    <UserPlus className="size-4" />
                                    Cadastrar participante
                                </button>
                            </DialogTrigger>
                            <DialogContent className="p-0">
                                <DialogNewParticipant />
                            </DialogContent>
                        </Dialog>
                    </header>

                    {participants.length > 0 ? (
                        <section className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-5">
                            {participants.map((participant) => (
                                <ParticipantItem
                                    key={participant.id}
                                    participant={participant}
                                    selected={selectedParticipants.includes(participant.id)}
                                    onToggle={() => handleParticipantSelection(participant.id)}
                                />
                            ))}
                        </section>
                    ) : (
                        // Estado vazio
                        <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                            <span className="flex size-12 items-center justify-center rounded-full bg-[#EDE7FE] text-[#7C5AED]">
                                <Users className="size-6" />
                            </span>
                            <p className="font-semibold text-gray-900">Nenhum participante cadastrado</p>
                            <p className="text-sm text-[#5D7285]">Cadastre participantes para poder criar uma votação.</p>
                        </div>
                    )}
                </div>

                {/* Barra inferior com o progresso da seleção */}
                {participants.length > 0 && (
                    <footer className="flex items-center justify-between gap-4 border-t border-gray-200 bg-white px-10 py-4">
                        <div className="flex items-center gap-4">
                            <div className="flex gap-1.5">
                                {[0, 1, 2].map((i) => (
                                    <span
                                        key={i}
                                        className={`h-1.5 w-8 rounded-full transition-colors ${
                                            i < selectedCount ? 'bg-[#7C5AED]' : 'bg-gray-200'
                                        }`}
                                    />
                                ))}
                            </div>
                            <span className="text-sm text-[#5D7285]">
                                <strong className="font-semibold text-gray-900">{selectedCount} de 3</strong> selecionados
                                {selectedCount < 2 && ` · faltam ${2 - selectedCount} para criar`}
                            </span>
                            {selectedCount > 0 && (
                                <button
                                    type="button"
                                    onClick={() => setSelectedParticipants([])}
                                    className="text-sm font-medium text-[#7C5AED] cursor-pointer hover:underline"
                                >
                                    Limpar seleção
                                </button>
                            )}
                        </div>

                        {/* Apenas mostra o botao para abrir o modal de criação de voto se houver participantes selecionados */}
                        {selectedCount >= 2 ? (
                            <Dialog>
                                <DialogTrigger asChild>
                                    <button
                                        type="button"
                                        className="flex items-center gap-2 rounded-lg bg-[#D818A5] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] shadow-sm cursor-pointer transition-colors hover:bg-[#C01694]"
                                    >
                                        Criar votação
                                        <ArrowRight className="size-4" />
                                    </button>
                                </DialogTrigger>
                                <DialogContent className="p-0">
                                    <form onSubmit={handleCreateVote} className="flex flex-col w-lg px-8 py-6 gap-5">
                                        <div className="flex flex-col gap-1">
                                            <DialogTitle>
                                                Escolha um título para a sua votação
                                            </DialogTitle>
                                            <p className="text-sm text-[#5D7285]">
                                                {selectedCount} participantes selecionados
                                            </p>
                                        </div>
                                        <input
                                            autoFocus
                                            className="w-full h-12 rounded-lg border border-gray-200 bg-[#F8F7FC] px-4 outline-none transition-all placeholder:text-gray-400 focus:border-[#7C5AED] focus:ring-2 focus:ring-[#7C5AED]/20"
                                            placeholder="Escreva algum titulo..."
                                            name="title"  
                                            type="text"
                                            value={voteTitle}
                                            onChange={(e) => setVoteTitle(e.target.value)}
                                            required
                                        />
                                        <div className="flex justify-end gap-2">
                                            {/* botão para fechar o modal*/}
                                            <DialogClose asChild>
                                                <button type="button" className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 cursor-pointer transition-colors hover:bg-gray-50">
                                                    Cancelar
                                                </button>
                                            </DialogClose>
                                            <button
                                                type="submit"
                                                disabled={isCreatingVote}
                                                className="rounded-lg bg-[#7C5AED] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] cursor-pointer transition-colors hover:bg-[#6D4AE0] disabled:opacity-50"
                                            >
                                                {isCreatingVote ? 'Criando...' : 'Confirmar Votação'}
                                            </button>
                                        </div>
                                    </form>
                                </DialogContent>
                            </Dialog>
                        ) : (
                            <button
                                type="button"
                                disabled
                                className="flex items-center gap-2 rounded-lg bg-gray-200 px-5 py-2.5 text-sm font-medium text-gray-500"
                            >
                                Criar votação
                                <ArrowRight className="size-4" />
                            </button>
                        )}
                    </footer>
                )}
            </main>
        </div>
    )
}