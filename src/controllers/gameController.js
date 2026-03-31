setInterval(() => {
    const users = require('./userStore');

    users.forEach(user => {
        user.points += user.autoClickPerSecond;
    });
}, 1000);

exports.gamePage = (req, res) => {
    if (!req.session.user) {
        return res.redirect('/login');
    }

    const user = req.session.user;

    const scale = Math.pow(2, (user.level || 1) - 1);

    res.render('pages/game', { user, scale });
};

exports.click = (req, res) => {
    const user = req.session.user;
    user.points += user.clickValue;
    res.redirect('/game');
};

exports.buyUpgrade = (req, res) => {
    const user = req.session.user;

if (!user.level) user.level = 1;

if (user.points >= 10 && user.level < 5) {
    user.points -= 10;
    user.clickValue += 1;
    user.autoClickPerSecond += 1;
    user.level += 1;
    }

    res.redirect('/game');
};