
const express = require('express');
require('./db/mongoose');

const userRouter = require('./routers/user');
const expenseRouter = require('./routers/expense');

const app = express();

app.use(express.json());

app.use(userRouter);
app.use(expenseRouter);

const port = 3001;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
