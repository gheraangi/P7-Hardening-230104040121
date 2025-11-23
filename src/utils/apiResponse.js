exports.success = (res, data, message = "OK") => {
  res.status(200).json({ success: true, message, data });
};

exports.error = (res, status = 400, message = "Bad Request") => {
  res.status(status).json({ success: false, message });
};
