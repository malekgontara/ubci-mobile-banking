// const User = require('../models/User');
// const jwt = require('jsonwebtoken');

// // Contrôleur de connexion
// exports.loginUser = async (req, res) => {
//   const { identifier, code } = req.body;

//   try {
//     const user = await User.findOne({ identifier });

//     if (!user) {
//       return res.status(401).json({ message: 'Utilisateur introuvable' });
//     }

//     // Comparaison simple (à sécuriser avec bcrypt si haché)
//     if (user.code !== code) {
//       return res.status(401).json({ message: 'Code incorrect' });
//     }

//     // Génération d’un token
//     const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
//       expiresIn: '1d',
//     });

//     res.json({
//       token,
//       role: user.role,
//     });
//   } catch (error) {
//     console.error('Erreur lors de la connexion :', error);
//     res.status(500).json({ message: 'Erreur serveur' });
//   }
// };
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Login controller
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: 'Utilisateur introuvable' });
    }

    const isMatch = await bcrypt.compare(password, user.password); // Compare hashed password

    if (!isMatch) {
      return res.status(401).json({ message: 'Mot de passe incorrect' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    res.json({
      token,
      role: user.role,
    });
  } catch (error) {
    console.error('Erreur lors de la connexion :', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
