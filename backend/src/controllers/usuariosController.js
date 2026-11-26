import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as usuariosModel from "../models/usuariosModel.js";

export async function cadastrarUsuario(req, res) {
  const { nome, email, senha } = req.body;
  if (!nome?.trim() || !email?.trim() || !senha) {
    return res.status(400).json({ message: "Nome, email e senha são obrigatórios." });
  }
  if (!email.includes("@") || senha.length < 8) {
    return res.status(400).json({ message: "Informe um email válido e uma senha com 8 caracteres." });
  }

  try {
    const senhaHash = await bcrypt.hash(senha, 10);
    const novoUsuario = await usuariosModel.cadastrarUsuario({
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      senhaHash
    });
    res.status(201).json({ message: "Usuário cadastrado com sucesso.", usuario: novoUsuario });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ message: "Este email já está cadastrado." });
    }
    res.status(500).json({ message: "Erro ao cadastrar usuário.", detalhe: error.message });
  }
}

export async function login(req, res) {
  const { email, senha } = req.body;
  if (!email?.trim() || !senha) {
    return res.status(400).json({ message: "Email e senha são obrigatórios." });
  }

  const usuario = await usuariosModel.buscarPorEmail(email.trim().toLowerCase());

  if (!usuario) {
    return res.status(401).json({
      message: "Email ou senha inválidos"
    });
  }

  const senhaCorreta = await bcrypt.compare(senha, usuario.senhaHash);

  if (!senhaCorreta) {
    return res.status(401).json({
      message: "Email ou senha inválidos"
    });
  }

  const token = jwt.sign(
    { id: usuario.id, nome: usuario.nome, email: usuario.email },
    process.env.TOKEN_SECRETO,
    { expiresIn: "2h" }
  );

  res.json({
    message: "Login efetuado com sucesso.",
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email
    },
    token
  });
}
