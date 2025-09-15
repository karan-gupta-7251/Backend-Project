const express = require('express');

const v1Routes = require('./routes/v1Routes');
const v2Routes = require('./routes/v2Routes');

const app = express();
const PORT = 3000; 

app.use(express.json());


app.use('/v1', v1Routes);
app.use('/v2', v2Routes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});