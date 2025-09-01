import jwt from 'jsonwebtoken';

export const signAccessToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, { expiresIn: process.env.ACCESS_TOKEN_TTL || '15m' });
};

export const signRefreshToken = (payload, jti) => {
  // Remover jti do payload e usar apenas na opção jwtid
  const { jti: _, ...payloadWithoutJti } = payload;
  return jwt.sign(payloadWithoutJti, process.env.JWT_REFRESH_SECRET, { 
    expiresIn: process.env.REFRESH_TOKEN_TTL || '7d', 
    jwtid: jti 
  });
};

export const verifyAccess = (token) => {
  try { return jwt.verify(token, process.env.JWT_ACCESS_SECRET); }
  catch (e){ return null; }
};

export const verifyRefresh = (token) => {
  try { return jwt.verify(token, process.env.JWT_REFRESH_SECRET); }
  catch (e){ return null; }
};