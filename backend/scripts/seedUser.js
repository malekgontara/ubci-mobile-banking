// seedUser.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User'); // ajuste le chemin

mongoose.connect('mongodb://localhost:27017/ubci-app'); // adapte l’URL

async function seedUser() {
  const hashedPassword = await bcrypt.hash('0120', 10);
  const user = new User({
    identifier: '01172634',
    password: hashedPassword,
    role: 'client',
  });

  await user.save();
  console.log('User created');
  process.exit();
}

seedUser();
