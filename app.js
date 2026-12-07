const express = require('express');
const app = express();
const port = 3000;
app.set("view engine", "ejs")
app.set("views", './views')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const connectDB = require('./config/dbConnect');
const methodOverride = require('method-override');

connectDB();

app.use(express.json());

app.get('/', (req, res) => {
	// res.send('Hello World!!');
	res.redirect('/contacts');
});

app.use(methodOverride('_method'));

app.use("/contacts", require("./routes/contactRoutes"));


app.listen(port, () => {
	console.log(`Server is running on http://localhost:${port}`);
});