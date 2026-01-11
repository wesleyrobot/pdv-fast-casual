import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed...');

  // Criar usuário admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@pdv.com' },
    update: {},
    create: {
      email: 'admin@pdv.com',
      password: hashedPassword,
      name: 'Administrador',
      role: 'ADMIN',
    },
  });
  console.log('✅ Usuário admin criado:', admin.email);

  // Criar categorias
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Pratos Feitos' },
      update: {},
      create: { name: 'Pratos Feitos', description: 'Refeições completas' },
    }),
    prisma.category.upsert({
      where: { name: 'Porções' },
      update: {},
      create: { name: 'Porções', description: 'Porções e petiscos' },
    }),
    prisma.category.upsert({
      where: { name: 'Bebidas' },
      update: {},
      create: { name: 'Bebidas', description: 'Bebidas diversas' },
    }),
    prisma.category.upsert({
      where: { name: 'Sobremesas' },
      update: {},
      create: { name: 'Sobremesas', description: 'Doces e sobremesas' },
    }),
  ]);
  console.log('✅ Categorias criadas:', categories.length);

  // Criar produtos
  const pratosFeitosId = categories[0].id;
  const porcoesId = categories[1].id;
  const bebidasId = categories[2].id;
  const sobremesasId = categories[3].id;

  await prisma.product.createMany({
    data: [
      {
        name: 'Feijoada Completa',
        description: 'Feijoada tradicional com arroz, couve e laranja',
        price: 45.90,
        cost: 20.00,
        stock: 12,
        minStock: 5,
        image: 'https://sabores-new.s3.amazonaws.com/public/2024/11/feijoada_1.jpg',
        categoryId: pratosFeitosId,
      },
      {
        name: 'Strogonoff de Frango',
        description: 'Strogonoff cremoso com batata palha',
        price: 32.00,
        cost: 15.00,
        stock: 20,
        minStock: 8,
        image: 'https://irp.cdn-website.com/33406c6e/dms3rep/multi/strogonoff_de_frango.jpg',
        categoryId: pratosFeitosId,
      },
      {
        name: 'Lasanha à Bolonhesa',
        description: 'Lasanha artesanal com molho bolonhesa',
        price: 38.50,
        cost: 18.00,
        stock: 15,
        minStock: 5,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9X_xMjcXQcYOIM7btDF1sPqOPO4k6jI08Tg&s',
        categoryId: pratosFeitosId,
      },
      {
        name: 'Batata Frita Crocante',
        description: 'Porção grande de batata frita sequinha',
        price: 24.00,
        cost: 8.00,
        stock: 30,
        minStock: 10,
        image: 'https://cidade1000.com.br/wp-content/uploads/2025/03/batata_frita.jpg',
        categoryId: porcoesId,
      },
      {
        name: 'Suco de Laranja Natural',
        description: 'Suco natural de laranja 500ml',
        price: 12.00,
        cost: 4.00,
        stock: 50,
        minStock: 15,
        image: 'https://static.ndmais.com.br/2025/05/suco-de-laranja.jpg',
        categoryId: bebidasId,
      },
      {
        name: 'Água Mineral Crystal',
        description: 'Água mineral sem gás 500ml',
        price: 5.00,
        cost: 2.00,
        stock: 100,
        minStock: 30,
        image: 'https://www.imigrantesbebidas.com.br/img/bebida/images/products/full/2893-agua-mineral-crystal-sem-gas-500ml.jpg',
        categoryId: bebidasId,
      },
      {
        name: 'Coca-Cola Zero',
        description: 'Refrigerante Coca-Cola Zero 350ml',
        price: 8.00,
        cost: 3.50,
        stock: 80,
        minStock: 25,
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop',
        categoryId: bebidasId,
      },
      {
        name: 'Pudim de Leite',
        description: 'Pudim caseiro tradicional',
        price: 14.90,
        cost: 6.00,
        stock: 25,
        minStock: 10,
        image: 'https://www.mococa.com.br/wp-content/uploads/2023/08/img-pudim.jpg',
        categoryId: sobremesasId,
      },
    ],
  });
  console.log('✅ Produtos criados: 8');

  console.log('🎉 Seed concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
