import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../models/Users.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { signAccessToken, signRefreshToken, verifyRefresh } from '../utils/jwt.js';
import { validate, registerSchema, loginSchema } from '../validations/authSchemas.js';
import { authRequired } from '../middlewares/auth.js';

const router = express.Router();

// POST /auth/register
router.post('/register', validate(registerSchema), async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Verificar se usuário já existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email já cadastrado' });
    }
    
    // Criar usuário
    const user = new User({ name, email, password });
    await user.save();
    
    // Gerar tokens
    const jti = uuidv4();
    const accessToken = signAccessToken({ sub: user._id });
    const refreshToken = signRefreshToken({ sub: user._id }, jti);
    
    // Salvar refresh token
    const refreshTokenDoc = new RefreshToken({
      user: user._id,
      jti,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 dias
    });
    await refreshTokenDoc.save();
    
    res.status(201).json({
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Erro no registro:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// POST /auth/login
router.post('/login', validate(loginSchema), async (req, res) => {
  try {
    const { email, password } = req.body;
    

    
    // Buscar usuário com senha
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }
    
    // Verificar senha
    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }
    
    // Gerar tokens
    const jti = uuidv4();
    const accessToken = signAccessToken({ sub: user._id });
    const refreshToken = signRefreshToken({ sub: user._id }, jti );
    
    // Salvar refresh token
    const refreshTokenDoc = new RefreshToken({
      user: user._id,
      jti,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 dias
    });
    await refreshTokenDoc.save();
    
    res.json({
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// POST /auth/refresh
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      return res.status(400).json({ error: 'Refresh token é obrigatório' });
    }
    
    // Verificar refresh token
    const decoded = verifyRefresh(refreshToken);
    if (!decoded) {
      return res.status(401).json({ error: 'Refresh token inválido' });
    }
    
    // Verificar se token existe no banco e não foi revogado
    const tokenDoc = await RefreshToken.findOne({ 
      jti: decoded.jti, 
      isRevoked: false,
      expiresAt: { $gt: new Date() }
    });
    
    if (!tokenDoc) {
      return res.status(401).json({ error: 'Refresh token inválido ou expirado' });
    }
    
    // Revogar token atual
    tokenDoc.isRevoked = true;
    await tokenDoc.save();
    
    // Gerar novos tokens
    const newJti = uuidv4();
    const newAccessToken = signAccessToken({ sub: decoded.sub });
    const newRefreshToken = signRefreshToken({ sub: decoded.sub }, newJti);
    
    // Salvar novo refresh token
    const newRefreshTokenDoc = new RefreshToken({
      user: decoded.sub,
      jti: newJti,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias
      replacedBy: decoded.jti
    });
    await newRefreshTokenDoc.save();
    
    res.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    });
  } catch (error) {
    console.error('Erro no refresh:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// GET /auth/me
router.get('/me', authRequired, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }
    
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    });
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

export default router;
