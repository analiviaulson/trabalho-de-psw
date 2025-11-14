const express = require('express');
const app = express();
const dotenv = require('dotenv').config();

app.use(express.static("app/public"));
app.use("view engine", "ejs");
app.set("views", "./app/views");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
var routes = require("./app/routes/router");
app.use("/", rotas);

app.listen(process.env.APP_PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.APP_PORT}
        /nhttp://localhost:${process.env.APP_PORT}`);
});
