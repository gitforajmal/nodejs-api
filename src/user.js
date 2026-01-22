import { Router } from "express";

const router = Router();

const users = [
    { id: 1, name: 'Bob' },
    { id: 2, name: 'Alice' },
    { id: 3, name: 'John' }
];

router.route('/admin').get((req, res) => {
    res.json(users);
}
).post((req, res) => {
    const data = req.body;
    console.log(data)
    users.push({ id: data.id, name: data.name });
    res.redirect('/api/users');
}).delete((req, res) => {
    console.log(`Remove ${req.body.id} from user list`);
    users.pop(req.body.id);
    res.redirect('/api/users');
})

router.get('/users', (req, res) => {
    res.json(users);
})

router.get('/user/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (user) {
        // res.json(user);
        res.render('user', {user: user});
    } else {
        res.sendStatus(404)
    }

})
export default router;
