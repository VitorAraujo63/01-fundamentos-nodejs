// import fastify from 'fastify'

// usar 'node:' para diferenciar pacotes padrões do node

// CommonJS => require
// ESModules => import/export
// precisa criar no packege.json o ´type: module´

// GET, POST, PUT, PATCH e DELETE

// Stateful - Stateless

// JSON - JavaScrip Object Notation


// Query Parameters: URL Stateful => Filtros, paginação, não-obrigatorios.
    // localhost:3333/users?userId=1&nome=Vitor (chave:valor)

// Route Parameters: Identificação de recurso 
    // localhost:3333/users/1

// Request Body: Envio de informações de um formulário (HTTPs)
    // diretamente pelo HTML sem informar na URL

import http from 'node:http'
import { json } from './middlewares/json.js'
import { routes } from './routes.js'
import { extractQueryParams } from './utils/extract-query-params.js'


const server = http.createServer(async (req, res) => {
    // const method = req.method
    const {method, url} = req

    await json(req, res)
    
    const route = routes.find(route => {
        return route.method == method && route.path.test(url)
    })

    if (route) {
        const routeParams = req.url.match(route.path)

        const { query, ...params } = routeParams.groups

        req.params = params
        req.query = query ? extractQueryParams(query) : {}

        return route.handler(req, res)
    }

    return res.writeHead(404).end()
})

server.listen(3333)