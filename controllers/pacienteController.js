const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function listar(req, res) {
    try {
        const pacientes = await prisma.paciente.findMany();

        return res.status(200).json(pacientes);
    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function cadastrar(req, res) {
    try {
        const {
            nome,
            cpf,
            dataNascimento,
            telefone,
            email,
            endereco
        } = req.body;

        const existe = await prisma.paciente.findUnique({
            where: { cpf }
        });

        if (existe) {
            return res.status(400).json({
                mensagem: "CPF já cadastrado"
            });
        }

        const paciente = await prisma.paciente.create({
            data: {
                nome,
                cpf,
                dataNascimento: new Date(dataNascimento),
                telefone,
                email,
                endereco
            }
        });

        return res.status(201).json(paciente);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function buscarPorId(req, res) {
    try {
        const { id } = req.params;

        const paciente = await prisma.paciente.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!paciente) {
            return res.status(404).json({
                mensagem: "Paciente não encontrado"
            });
        }

        return res.status(200).json(paciente);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function atualizar(req, res) {
    try {
        const { id } = req.params;

        const paciente = await prisma.paciente.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!paciente) {
            return res.status(404).json({
                mensagem: "Paciente não encontrado"
            });
        }

        const atualizado = await prisma.paciente.update({
            where: {
                id: Number(id)
            },
            data: req.body
        });

        return res.status(200).json(atualizado);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function deletar(req, res) {
    try {
        const { id } = req.params;

        const paciente = await prisma.paciente.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!paciente) {
            return res.status(404).json({
                mensagem: "Paciente não encontrado"
            });
        }

        const consultas = await prisma.consulta.findMany({
            where: {
                pacienteId: Number(id)
            }
        });

        if (consultas.length > 0) {
            return res.status(400).json({
                mensagem: "Paciente possui consultas cadastradas"
            });
        }

        await prisma.paciente.delete({
            where: {
                id: Number(id)
            }
        });

        return res.status(200).json({
            mensagem: "Paciente removido com sucesso"
        });

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

module.exports = {
    listar,
    cadastrar,
    buscarPorId,
    atualizar,
    deletar
};