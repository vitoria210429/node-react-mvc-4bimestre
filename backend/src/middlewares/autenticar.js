import jwt from "jsonwebtoken";

export default function autenticar(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Acesso não autorizado. Token ausente"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    req.usuario = jwt.verify(token, process.env.TOKEN_SECRETO);
    next();
  } catch {
    return res.status(401).json({
      message: "Acesso não autorizado. Token inválido ou expirado"
    });
  }
}
