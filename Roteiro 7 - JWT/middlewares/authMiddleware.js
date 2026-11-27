const jwt = require('jsonwebtoken');

function autenticarToken(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ erro: 'Token não enviado' });
  }

  const partes = authHeader.split(' ');
  if (partes.length !== 2 || partes[0] !== 'Bearer') {
    return res.status(401).json({ erro: 'Formato de token inválido. Use: Bearer <token>' });
  }

  const token = partes[1];

  jwt.verify(token, process.env.SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ erro: 'Token inválido ou expirado' });
    }

    req.usuario = decoded;
    next();
  });
}

function autorizarRole(roleNecessaria) {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(500).json({ erro: 'Usuário não carregado na requisição' });
    }

    if (req.usuario.role !== roleNecessaria) {
      return res.status(403).json({ erro: 'Acesso negado: permissão insuficiente' });
    }

    next();
  };
}

module.exports = {
  autenticarToken,
  autorizarRole
};
