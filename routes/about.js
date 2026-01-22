export default async function(fastify, opts) {
  fastify.get('/about', (req, res) => {
    return "Hexlet project";
  })
}