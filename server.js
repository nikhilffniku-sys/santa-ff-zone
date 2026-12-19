const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const DB = 'registrations.json';

function getData() {
  try {
    return JSON.parse(fs.readFileSync(DB, 'utf8'));
  } catch {
    return [];
  }
}

app.post('/register', (req, res) => {
  const {uid, game, youtube, email} = req.body;

  if (!uid || !game || !youtube || !email) {
    return res.status(400).json({message:'All fields required'});
  }

  const data = getData();

  if (data.some(x => x.uid === uid)) {
    return res.status(409).json({message:'UID already registered'});
  }

  data.push({uid, game, youtube, email});
  fs.writeFileSync(DB, JSON.stringify(data, null, 2));

  res.json({message:'Registration successful!'});
});

app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
  console.log('SANTA FF ZONE running on port 3000');
});
