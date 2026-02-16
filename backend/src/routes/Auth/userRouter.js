// this is the user router and it shall handle everything related to the user like login and register and so on

import { Router } from 'express';
import { UserLogin, UserReg } from '../../utils/valid.js';
import { login, register, renew } from '../../controllers/Auth/UserController.js';

const userRouter = Router();


userRouter.post('/login', UserLogin, login);
userRouter.post('/register', UserReg, register);
userRouter.get('/renew', renew);

export default userRouter;