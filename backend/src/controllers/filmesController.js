import * as filmesModel from "../models/filmesModel.js";

function validarFilme(dados, completo = false) {
  const { titulo, genero, anoLancamento, diretor, sinopse } = dados;
  const ano = Number(anoLancamento);

  if (completo) {
    if (!titulo?.trim() || !genero?.trim() || !diretor?.trim() || !sinopse?.trim()) {
      return "Preencha título, gênero, diretor e sinopse.";
    }
    if (!anoLancamento) {
      return "Informe o ano de lançamento.";
    }
  }

  if (anoLancamento && (!Number.isInteger(ano) || ano < 1888 || ano > 2100)) {
    return "Ano de lançamento inválido.";
  }

  return null;
}

export async function listarFilmes(req, res) {
  try {
    const filmes = await filmesModel.listarTodos();
    res.json(filmes);
  } catch (error) {
    res.status(500).json({ message: "Erro ao listar filmes.", detalhe: error.message });
  }
}

export async function buscarFilme(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "ID inválido." });
  }

  const filme = await filmesModel.buscarPorId(id);
  if (!filme) {
    return res.status(404).json({ message: "Filme não encontrado." });
  }

  res.json(filme);
}

export async function cadastrarFilme(req, res) {
  const erro = validarFilme(req.body, true);
  if (erro) return res.status(400).json({ message: erro });

  const dados = {
    titulo: req.body.titulo.trim(),
    genero: req.body.genero.trim(),
    anoLancamento: Number(req.body.anoLancamento),
    diretor: req.body.diretor.trim(),
    sinopse: req.body.sinopse.trim()
  };

  try {
    const filme = await filmesModel.criar(dados);
    res.status(201).json({ message: "Filme cadastrado com sucesso.", filme });
  } catch (error) {
    res.status(500).json({ message: "Erro ao cadastrar filme.", detalhe: error.message });
  }
}

export async function editarFilme(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ message: "ID inválido." });

  const erro = validarFilme(req.body);
  if (erro) return res.status(400).json({ message: erro });

  const dados = {};
  for (const campo of ["titulo", "genero", "diretor", "sinopse"]) {
    if (req.body[campo] !== undefined) dados[campo] = req.body[campo].trim();
  }
  if (req.body.anoLancamento !== undefined) dados.anoLancamento = Number(req.body.anoLancamento);

  try {
    const filme = await filmesModel.atualizar(id, dados);
    res.json({ message: "Filme atualizado com sucesso.", filme });
  } catch (error) {
    if (error.code === "P2025") return res.status(404).json({ message: "Filme não encontrado." });
    res.status(500).json({ message: "Erro ao atualizar filme.", detalhe: error.message });
  }
}

export async function removerFilme(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ message: "ID inválido." });

  try {
    await filmesModel.excluir(id);
    res.json({ message: "Filme removido com sucesso." });
  } catch (error) {
    if (error.code === "P2025") return res.status(404).json({ message: "Filme não encontrado." });
    res.status(500).json({ message: "Erro ao remover filme.", detalhe: error.message });
  }
}
