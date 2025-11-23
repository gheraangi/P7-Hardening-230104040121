module.exports = (req, res, next) => {
  const { code, title, credits } = req.body;

  if (!code)
    return res.status(400).json({ status: "fail", message: "Field 'code' wajib diisi" });
  if (!title)
    return res.status(400).json({ status: "fail", message: "Field 'title' wajib diisi" });
  if (credits === undefined)
    return res.status(400).json({ status: "fail", message: "Field 'credits' wajib diisi" });
  if (typeof credits !== 'number')
    return res.status(400).json({ status: "fail", message: "Field 'credits' harus number" });

  next();
};
