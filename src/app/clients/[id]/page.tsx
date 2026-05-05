import { getSession } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { ClientDetailView } from "./view"

interface ClientDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function ClientDetailPage({ params }: ClientDetailPageProps) {
  const { id } = await params
  const session = await getSession()
  
  if (!session?.id) {
    return null
  }

  const client = await prisma.client.findFirst({
    where: { id },
    include: {
      assignedTo: {
        select: { name: true },
      },
    },
  })

  if (!client) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-slate-500">Client not found</p>
      </div>
    )
  }

  return <ClientDetailView client={client} />
}
