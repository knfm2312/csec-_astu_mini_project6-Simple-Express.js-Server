exports.getHome = (req, res) => {
  res.json({ message: 'Welcome to the Home Page!' });
};

exports.getTime = (req, res) => {
  const time = new Date().toLocaleTimeString();
  res.json({ message: `now time is ${time}` });
};
