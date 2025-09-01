import { verifyAccess } from '../utils/jwt.js';
import { User } from '../models/Users.js';

export async function authRequired(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const parts = header.split(' ');
    
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({ error: 'Token ausente' });
    }
    
    const decoded = verifyAccess(parts[1]);
    if (!decoded) {
      return res.status(401).json({ error: 'Token inválido/expirado' });
    }

    const user = await User.findById(decoded.sub);
    if (!user) {
      return res.status(401).json({ error: 'Usuário não existe' });
    }
    
    req.user = { 
      id: String(user._id), 
      email: user.email, 
      name: user.name 
    };
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Erro na autenticação' });
  }
}
