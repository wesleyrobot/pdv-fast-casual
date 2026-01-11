export type Product = {
    id: string
    name: string
    price: number
    image: string
    category: string
    stock?: number
    description?: string
}

export type Category = "Todos" | "Pratos Feitos" | "Bebidas" | "Sobremesas" | "Porções"
export const CATEGORIES: Category[] = ["Todos", "Pratos Feitos", "Bebidas", "Sobremesas", "Porções"]

// Função para buscar produtos da API
export async function fetchProducts(): Promise<Product[]> {
    try {
        const response = await fetch('http://localhost:3001/api/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        
        // Transformar dados da API para o formato do frontend
        return data.map((product: any) => ({
            id: product.id,
            name: product.name,
            price: parseFloat(product.price),
            image: product.image,
            category: product.category.name,
            stock: product.stock,
            description: product.description,
        }));
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}
