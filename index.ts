import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { authRouter } from './routes/auth';
import { adminRouter } from './routes/admin';
import { storesRouter } from './routes/stores';
import { ownerRouter } from './routes/owner';
import { userRouter } from './routes/user';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (_req, res) => res.json({ ok: true, service: 'roxiler-server' }));

app.use('/auth', authRouter);
app.use('/admin', adminRouter);
app.use('/', storesRouter);
app.use('/', userRouter);
app.use('/owner', ownerRouter);

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
