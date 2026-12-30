import express from 'express';
const app = express();

app.use(express.json());
app.use(express.static('.'));

app.listen(5040, () => {
  console.log('http://localhost:5040/');
});