const agentMiddleware = (req, res, next) => {
    if (req.user && req.user.role === 'agent') {
        return next();
    }
    return res.status(403).json({ message: 'Access denied. Agents only.' });
};

module.exports = agentMiddleware;