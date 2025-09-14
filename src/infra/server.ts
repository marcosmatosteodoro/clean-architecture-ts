import express from 'express';

const app = express();
app.use(express.json());

// Aqui você pode importar suas rotas e controllers, por exemplo:
// import { productRoutes } from '@/routes/product-routes';
// app.use('/products', productRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
export { app };
