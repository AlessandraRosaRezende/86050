const userService = require('../services/user.service');
const { generateToken } = require('../utils/auth');

const registerUser = async(req, res) => {
  try {
    const { first_name, last_name, email, password } = req.body;
    if (!first_name || !last_name || !email || !password) {
      return res.status(401).json({ message: 'Dados obrigatórios não informados' })
    }
    await userService.registerUser(req.body);
    return res.status(201).json({ message: 'Usuário criado' })
  } catch(err) {
    return res.status(500).json({ message: err.message })
  }
}

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await userService.validateCredentials(email, password);
  if (!user) return res.redirect('/users/login?error=1');

  const token = generateToken({ id: user._id, email: user.email, role: user.role });
  res.cookie('currentUser', token, { signed: true, httpOnly: true });
  res.redirect('/users/current');
}

module.exports = {
  registerUser,
  loginUser
}