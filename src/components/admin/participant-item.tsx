import { useParticipants } from "@/context/use-participants";
import { Check, SquarePen, Trash2 } from "lucide-react";

interface ParticipantItemType {
 participant: {
    id: string,
    name: string,
    imageUrl: string
 }
 selected: boolean
 onToggle: () => void
}

export function ParticipantItem({ participant, selected, onToggle }: ParticipantItemType) {
    const { DeleteParticipant } = useParticipants()

    return (
        <div
            className={`group relative flex flex-col overflow-hidden rounded-xl border bg-white transition-all ${
                selected
                    ? 'border-[#7C5AED] ring-2 ring-[#7C5AED]/20 shadow-md'
                    : 'border-gray-200 shadow-sm hover:border-[#CCBFF8] hover:shadow-md'
            }`}
        >
            {/* Área clicável que seleciona/desseleciona o participante */}
            <button
                type="button"
                onClick={onToggle}
                aria-pressed={selected}
                className="flex flex-col items-center gap-3 px-6 pt-8 pb-6 cursor-pointer"
            >
                <img
                    className={`size-20 rounded-full object-cover ring-4 transition-all ${
                        selected ? 'ring-[#EDE7FE]' : 'ring-gray-100'
                    }`}
                    src={participant.imageUrl}
                    alt={participant.name}
                />
                <span className="w-full truncate font-semibold text-gray-900">{participant.name}</span>
                <span className={`text-xs font-medium ${selected ? 'text-[#7C5AED]' : 'text-[#5D7285]'}`}>
                    {selected ? 'Selecionado' : 'Clique para selecionar'}
                </span>
            </button>

            {/* Indicador de seleção no canto */}
            <span
                className={`pointer-events-none absolute top-3 right-3 flex size-6 items-center justify-center rounded-full border-2 transition-all ${
                    selected
                        ? 'border-[#7C5AED] bg-[#7C5AED] text-white'
                        : 'border-gray-300 bg-white text-transparent'
                }`}
            >
                <Check className="size-3.5" strokeWidth={3} />
            </span>

            {/* Ações */}
            <div className="flex border-t border-gray-100">
                <button
                    type="button"
                    className="flex flex-1 items-center justify-center gap-2 py-2.5 text-sm font-medium text-[#5D7285] cursor-pointer transition-colors hover:bg-[#F3F0FE] hover:text-[#7C5AED]"
                >
                    <SquarePen className="size-4" />
                    Editar
                </button>

                <button
                    type="button"
                    onClick={() => DeleteParticipant(participant.id)}
                    className="flex flex-1 items-center justify-center gap-2 border-l border-gray-100 py-2.5 text-sm font-medium text-[#5D7285] cursor-pointer transition-colors hover:bg-red-50 hover:text-red-600"
                >
                    <Trash2 className="size-4" />
                    Excluir
                </button>
            </div>
        </div>
    )
}
