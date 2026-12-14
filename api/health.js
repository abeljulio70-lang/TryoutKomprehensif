module.exports = (req, res) => {
  res.status(200).json({
    ok: true,
    service: 'tryout-kompre-dtk-ugm',
    version: '2.0.0',
    timestamp: new Date().toISOString()
  });
};
