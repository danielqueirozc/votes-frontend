import { useEffect } from "react";
import { CalendarDays, Trash2, Trophy, Vote } from "lucide-react";
import { Sidebar } from "../sidebar";
import { UseVote } from "@/context/vote-context";
import { DateFormatter } from "@/utils/date-formatter";

export function Votations() {
  const { votes, List, Delete } = UseVote()

  useEffect(() => {
    List()
  }, [List])

  const hasVotes = votes.length > 0

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex flex-1 flex-col gap-8 p-10 overflow-auto bg-[#F8F7FC]">
        {/* Cabeçalho da página */}
        <header className="flex items-end justify-between">
          <div>
            <h1 className="font-bold text-2xl text-gray-900">Minhas votações</h1>
            <p className="text-sm text-[#5D7285] mt-1">
              {hasVotes
                ? `${votes.length} ${votes.length === 1 ? 'votação realizada' : 'votações realizadas'}`
                : 'Seu histórico de votações aparecerá aqui'}
            </p>
          </div>
          <button
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-[#5D7285] cursor-pointer transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none disabled:opacity-50"
            onClick={() => Delete()}
            disabled={!hasVotes}
          >
            <Trash2 className="size-4" />
            Limpar histórico
          </button>
        </header>

        {hasVotes ? (
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            {/* table-fixed + colgroup garantem que as colunas fiquem alinhadas em todas as linhas */}
            <table className="w-full table-fixed text-left">
              <colgroup>
                <col className="w-1/2" />
                <col className="w-1/4" />
                <col className="w-1/4" />
              </colgroup>
              <thead className="bg-[#F3F0FE]">
                <tr className="text-xs font-semibold uppercase tracking-wide text-[#7C5AED]">
                  <th className="px-6 py-3">Nome da votação</th>
                  <th className="px-6 py-3">Data de realização</th>
                  <th className="px-6 py-3">Vencedor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {votes.map((vote) => (
                  <tr key={vote.id} className="transition-colors hover:bg-[#FAF8FF]">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#EDE7FE] text-[#7C5AED]">
                          <Vote className="size-4" />
                        </span>
                        <span className="font-medium text-gray-900 truncate">{vote.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-2 text-sm text-[#5D7285]">
                        <CalendarDays className="size-4 shrink-0" />
                        <span className="truncate">{vote.createdAt && DateFormatter(vote.createdAt)}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {vote.winnerName === null ? (
                        <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
                          Nenhum vencedor
                        </span>
                      ) : (
                        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#EDE7FE] px-3 py-1 text-xs font-semibold text-[#7C5AED]">
                          <Trophy className="size-3.5 shrink-0" />
                          <span className="truncate">{vote.winnerName}</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          // Estado vazio
          <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-[#EDE7FE] text-[#7C5AED]">
              <Vote className="size-6" />
            </span>
            <p className="font-semibold text-gray-900">Nenhuma votação ainda</p>
            <p className="text-sm text-[#5D7285]">Quando você finalizar uma votação, ela aparecerá aqui.</p>
          </div>
        )}
      </main>
    </div>
  )
}
