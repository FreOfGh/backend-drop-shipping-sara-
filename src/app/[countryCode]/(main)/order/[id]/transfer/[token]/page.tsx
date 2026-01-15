import { Heading, Text } from "@medusajs/ui"
import TransferActions from "@modules/order/components/transfer-actions"
import TransferImage from "@modules/order/components/transfer-image"

export default async function TransferPage({
  params,
}: {
  params: { id: string; token: string }
}) {
  const { id, token } = params

  return (
    <div className="flex flex-col gap-y-4 items-start w-2/5 mx-auto mt-10 mb-20">
      <TransferImage />
      <div className="flex flex-col gap-y-6">
        <Heading level="h1" className="text-xl text-zinc-900">
          Transferencia de compra {id}
        </Heading>
        <Text className="text-zinc-600">
          Has recibido una solicitud para transferir la compra con el identificador #{id} a tu cuenta.
        </Text>
        <div className="w-full h-px bg-zinc-200" />
        <Text className="text-zinc-600">
          Si aceptas, el nuevo propietario asumirá todas las responsabilidades y
          permisos asociados con esta orden.
        </Text>
        <Text className="text-zinc-600">
          Si no estás seguro acerca de esta solicitud, te recomendamos que la rechaces
        </Text>
        <div className="w-full h-px bg-zinc-200" />
        <TransferActions id={id} token={token} />
      </div>
    </div>
  )
}
