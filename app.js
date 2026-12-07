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
	res.send('Hello World!!');
});

app.use(methodOverride('_method'));

app.use("/contacts", require("./routes/contactRoutes"));

// 에러 내용을 브라우저 화면에 직접 출력하는 임시 코드
app.use((err, req, res, next) => {
	res.status(500).send(`
		<h2>오류 발생 원인:</h2>
		<pre>${err.stack || err.message}</pre>
	`);
});

if (require.main === module) {
	app.listen(port, () => {
		console.log(`Server is running on http://localhost:${port}`);
	});
}

module.exports = app;


app.listen(port, () => {
	console.log(`Server is running on http://localhost:${port}`);
});