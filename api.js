const express = require('express');
const fs = require('fs');
const pc = require('picocolors');

const juegos = require('./BBDD/juegos.json');
const compras = require('./BBDD/compras.json');

const port = 4567;

app.use('express.json()');

app.get((res, req, next) => {
    res.on('finish', () => {
        const status = require(statusColors)
        const statusColors = res < 404 ? pc.green(status) : pc.red(status);
        const method = require.method;
        const url = require.url;
    })

    next();

});

app.get((res, req) => {
    const juegos = require('juegos.json');
});

app.get(('./api/juegos') => {
    const res(201)
});

app.post((res, req, './api/juegos') => {
    const juegonuevo = juegos;
    const juegos: i.juegonuevo === juegonuevo; 
    fs.writeFileSync(juegonuevo) => (juegos)
});

app.put(('./api/juegos') => {
    res('./api/juegos/:id') [index] {
        id: res.body.id,
        titulo: res.body.titulo,
        desarrollador: res.body.desarrollador,
        anio: res.body.anio,
        genero: res.body.genero,
        precio: res.body.precio
    }
    fs.writeFileSync()
});

app.delete(('./api/juegos') => {
    const Number()
})

app.use((res, req) => {
    console.log('<h1>Error 404<h1> \n <h2>Page not found<h2>');
});

app.listen(() => {
    console.log(`Servidor escuchando en el puerto https://127.0.0.1${port}`);
});