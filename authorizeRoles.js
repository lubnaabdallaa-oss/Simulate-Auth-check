// authorizeRoles.js
function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    const role = req.headers['role']; // simulate auth via header

   
     if (!role) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    // If  role is Sale Agent → Unauthorized
    // If role is not in allowed list → Forbidden
    if (!allowedRoles.includes(role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    // Role is valid → continue
    next();
  };
}

module.exports = authorizeRoles;