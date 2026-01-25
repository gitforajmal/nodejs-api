import express from "express";
import  userRouter from "./user.js";
import feedbackRouter from "./feedback.js";

const app = express();
app.use(express.json());
app.use(express.static('public'))
app.set('view engine', 'ejs');


app.use('/api/feedback', feedbackRouter);
app.use('/api', userRouter);

app.get('/', (req, res) => {
    res.redirect('Home.html');
})
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
})