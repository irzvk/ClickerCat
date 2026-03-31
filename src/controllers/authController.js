const users = require('./userStore');

exports.register = (req, res) => {
    const { username, password } = req.body;

    const user = {
        username,
        password,
        points: 0,
        clickValue: 1,
        autoClickPerSecond: 0
    };

    users.push(user);
    res.redirect('/login');
};

exports.login = (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username);

    if (!user || user.password !== password) {
        return res.render('pages/login', { error: 'Wrong login or password' });
    }

    req.session.user = user;
    res.redirect('/game');
};

exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
};