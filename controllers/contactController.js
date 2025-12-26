exports.getContact = (req, res) => {
  res.json({ message: 'Contact me at yabsr23@gmail.com' });
};

exports.postContact = (req, res) => {
  const { name, message } = req.body;

  if (!name || !message) {
    return res.status(400).json({ error: 'Name and message are required!' });
  }

  res.json({
    success: true,
    received: { name, message },
  });
};
