const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function listar(req, res) {
    try {
        const especialidades = await prisma.especialidade.findMany();

        return res.status(200).json(especialidades);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function cadastrar(req, res) {
    try {
        const { nome, descricao } = req.body;

        const existe = await prisma.especialidade.findUnique({
            where: {
                nome
            }
        });

        if (existe) {
            return res.status(400).json({
                mensagem: "Especialidade já cadastrada"
            });
        }

        const especialidade = await prisma.especialidade.create({
            data: {
                nome,
                descricao
            }
        });

        return res.status(201).json(especialidade);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

module.exports = {
    listar,
    cadastrar
};