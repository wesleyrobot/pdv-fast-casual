import { CartItemType } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"
import { Trash2, Minus, Plus } from "lucide-react"

interface CartItemProps {
    item: CartItemType
    onUpdateQuantity: (id: string, delta: number) => void
    onRemove: (id: string) => void
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
    return (
        <div className="flex items-center gap-4 py-4 border-b last:border-0 border-border/50 animate-in slide-in-from-right-4 fade-in duration-300">
            <div className="flex flex-col flex-1 min-w-0">
                <span className="font-semibold truncate text-foreground text-sm lg:text-base">{item.name}</span>
                <span className="text-sm text-muted-foreground">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}
                </span>
            </div>

            <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-md"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                    >
                        <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-md"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                        <Plus className="h-3 w-3" />
                    </Button>
                </div>
                <div className="w-20 text-right font-bold text-base">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price * item.quantity)}
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={() => onRemove(item.id)}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        </div>
    )
}
