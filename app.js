const express = require('express')
const app = express()
const port = 3000



app.get('/about', (req, res) => {
    console.log('a página about foi acessada')
    res.send('/about')
})

app.post('/data', (req, res) => {
    console.log('a página data foi acessada')
    res.send('/data')
})

app.get ('/users', (req, res) => {
    res.redirect('/signup')
})

app.get('/signup', (req, res) => {
    console.log('a página users signup foi acessada')
    res.send('finge q tem um forms')
})

app.get('/users/:userid', (req, res) => {
    userid = req.params.userid
    console.log('a página users signin foi acessada')
    res.send(`bem vindo a página, usuário ${userid}`)
})

app.get('/*splat', (req,res) => {
    res.send('Página não encotrada - 404. Para voltar clique <a href= "http://localhost:3000/about"> aqui </a>')
})

app.listen(port, () => {
    console.log('server running...')
})