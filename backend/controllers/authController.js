const axios = require('axios');
const User = require('../models/User');

const clientId = process.env.AIRTABLE_CLIENT_ID;
const clientSecret = process.env.AIRTABLE_CLIENT_SECRET;
const redirectUri = `${process.env.BASE_URL}/auth/airtable/callback`;

exports.airtableLogin = (req, res) => {
  const url = `https://airtable.com/oauth2/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}`;
  res.redirect(url);
};

exports.airtableCallback = async (req, res) => {
  const { code } = req.query;

  try {
    const tokenResponse = await axios.post('https://airtable.com/oauth2/token', {
      grant_type: 'authorization_code',
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri
    });

    const { access_token, refresh_token, account_id } = tokenResponse.data;

    // Save or update user in MongoDB
    let user = await User.findOne({ airtableUserId: account_id });
    if (!user) {
      user = new User({
        airtableUserId: account_id,
        accessToken: access_token,
        refreshToken: refresh_token
      });
    } else {
      user.accessToken = access_token;
      user.refreshToken = refresh_token;
      user.lastLogin = Date.now();
    }
    await user.save();

    res.json({ message: 'Login successful', user });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'OAuth failed' });
  }
};
