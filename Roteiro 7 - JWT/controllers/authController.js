const jwt = require('jsonwebtoken');

const usuarios = [
  { id: 1, usuario: 'admin', senha: '123', role: 'admin' }
];

function cadastrar(req, res) {
  const { usuario, senha, role } = req.body;

  if (!usuario || typeof usuario !== 'string' || usuario.trim() === '') {
    return res.status(400).json({ erro: 'O campo usuario é obrigatório e deve ser um texto válido' });
  }

  if (!senha || typeof senha !== 'string' || senha.length < 3) {
    return res.status(400).json({ erro: 'O campo senha é obrigatório e deve ter pelo menos 3 caracteres' });
  }

  const roleDefinida = role || 'user';
  if (roleDefinida !== 'admin' && roleDefinida !== 'user') {
    return res.status(400).json({ erro: "O campo role deve ser 'admin' ou 'user'" });
  }

  const usuarioExistente = usuarios.find(u => u.usuario === usuario.trim());
  if (usuarioExistente) {
    return res.status(400).json({ erro: 'Usuário já cadastrado' });
  }

  const novoUsuario = {
    id: usuarios.length + 1,
    usuario: usuario.trim(),
    senha,
    role: roleDefinida
  };

  usuarios.push(novoUsuario);

  return res.status(201).json({
    mensagem: 'Usuário cadastrado com sucesso',
    usuario: {
      id: novoUsuario.id,
      usuario: novoUsuario.usuario,
      role: novoUsuario.role
    }
  });
}

function login(req, res) {
  const { usuario, senha } = req.body;

  if (!usuario || !senha) {
    return res.status(400).json({ erro: 'Preencha usuario e senha' });
  }

  const user = usuarios.find(u => u.usuario === usuario && u.senha === senha);

  if (!user) {
    return res.status(401).json({ erro: 'Credenciais inválidas' });
  }

  const token = jwt.sign(
    {
      id: user.id,
      usuario: user.usuario,
      role: user.role
    },
    process.env.SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1m' }
  );

  return res.json({ token });
}

function me(req, res) {
  return res.json({
    mensagem: 'Acesso autorizado',
    usuario: req.usuario
  });
}

function areaAdmin(req, res) {
  return res.json({
    mensagem: 'Área administrativa',
    usuario: req.usuario
  });
}

module.exports = {
  cadastrar,
  login,
  me,
  areaAdmin
};
