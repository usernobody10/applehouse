"use client"

import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SheetTitle } from "./ui/sheet"
import whatsappsvg from '@/assets/whatsappsvg.svg'
import Image from "next/image"
import { useSession } from "next-auth/react"
import { BadgePercent } from "lucide-react"
import { cn } from "@/lib/utils"

export function Cart() {
  const { cart, removeFromCart, clearCart, getCartTotal } = useCart()
  const { data } = useSession()
  const isNewUser = data?.user ? new Date().getTime() - new Date(data.user.createdAt).getTime() < 1000 * 60 * 60 * 24 * 7 : false

  const sendToWhatsApp = () => {
    const formatMessage = (items) => {
      let message = isNewUser ? "*Pedido en Apple House* \n\n*Productos:* \n\n*Descuento del 10% aplicado por ser nuevo usuario*\n" : "*Pedido en Apple House* \n\n*Productos:*";

      items.forEach((item, index) => {
        message += `\n${index + 1}. *${item.name}*`;

        if (item.color) {
          message += `\n   - Color: ${item.color}`;
        }

        if (item.storage) {
          message += `\n   - Almacenamiento: ${item.storage}`;
        }

        message += `\n   - Cantidad: ${item.quantity}\n`;
      });

      message += `\n*Total:* $${items.reduce((total, item) => total + item.price * item.quantity, 0).toLocaleString()}`;

      return message;
    };

    const phoneNumber = '573334307190';

    const message = encodeURIComponent(formatMessage(cart));

    const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;

    window.open(whatsappLink, '_blank');
  }

  return (
    (<div className="flex flex-col h-full">
      <SheetTitle className="text-lg font-semibold mb-4">Tu carrito</SheetTitle>
      {cart.length === 0 ? (
        <p>Tu carrito esta vació.</p>
      ) : (
        <>
          <ScrollArea className="flex-grow">
            {cart.map((item) => (
              <div key={crypto.randomUUID()} className="flex justify-between items-center mb-4">
                <div>
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                  <h3 className="font-medium">{item.name}</h3>
                  {item.color && <p className="text-sm text-gray-500 font-bold">Color: {item.color}</p>}
                  {item.storage && <p className="text-sm text-gray-500 font-bold">Almacenamiento: {item.storage}</p>}
                  <p className="text-sm text-gray-500 font-bold flex items-center gap-2">
                    Cantidad: {item.quantity} x <span className="text-green-500">$</span>{item.price.toLocaleString()}
                    <BadgePercent className={cn("text-red-500", !isNewUser && "hidden")} />
                  </p>
                </div>
                <Button variant="destructive" size="sm" onClick={() => removeFromCart(item)}>
                  Eliminar
                </Button>
              </div>
            ))}
          </ScrollArea>
          <div className="mt-4 pt-4 border-t">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold">Total:</span>
              <span className="font-semibold">${getCartTotal().toLocaleString()}</span>
            </div>
            <Button className="w-full" onClick={clearCart}>
              Vaciar carrito
            </Button>
            <Button className="w-full mt-2 bg-green-500 hover:bg-green-600" onClick={sendToWhatsApp}>
              <Image src={whatsappsvg} alt="WhatsApp" width={18} height={18} className="mr-1" />
              Ir a pago
            </Button>
          </div>
        </>
      )}
    </div>)
  );
}

