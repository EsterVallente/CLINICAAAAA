const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function listar(req, res) {
    try {
        const usuarios = await prisma.usuario.findMany();

        return res.status(200).json(usuarios);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function cadastrar(req, res) {
    try {
        const { nome, email, senha, perfil } = req.body;

        const existe = await prisma.usuario.findUnique({
            where: { email }
        });

        if (existe) {
            return res.status(400).json({
                mensagem: "Email já cadastrado"
            });
        }

        const usuario = await prisma.usuario.create({
            data: {
                nome,
                email,
                senha,
                perfil
            }
        });

        return res.status(201).json(usuario);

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