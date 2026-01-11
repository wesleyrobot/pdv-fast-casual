import { Product } from "@/lib/data"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ProductCardProps {
    product: Product
    onAdd: (product: Product) => void
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
    return (
        <motion.div
            whileTap={{ scale: 0.95 }}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
            <Card
                className="overflow-hidden cursor-pointer h-full flex flex-col hover:shadow-lg transition-shadow border-border/50 bg-card/50 backdrop-blur-sm"
                onClick={() => onAdd(product)}
            >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    {product.stock && product.stock < 20 && (
                        <Badge variant="secondary" className="absolute top-2 right-2 bg-black/50 text-white backdrop-blur-md border-0">
                            Restam {product.stock}
                        </Badge>
                    )}
                </div>
                <CardContent className="flex flex-col gap-1 p-4 flex-1">
                    <div className="flex justify-between items-start gap-2">
                        <h3 className="font-bold text-lg leading-tight text-foreground line-clamp-2">{product.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0 mt-auto flex justify-between items-center">
                    <span className="text-xl font-bold text-primary">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                    </span>
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                    </div>
                </CardFooter>
            </Card>
        </motion.div>
    )
}
