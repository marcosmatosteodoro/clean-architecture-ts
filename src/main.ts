import express from 'express';
import { productRoutes } from '@/routes/product-routes';

const app = express();

app.use(express.json());

// Rotas de produto
app.use('/products', productRoutes);

// Exemplo de rota raiz
app.get('/', (req, res) => res.send('API rodando 🚀'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
