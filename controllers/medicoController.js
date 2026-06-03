const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function listar(req, res) {
    try {
        const medicos = await prisma.medico.findMany({
            include: {
                especialidade: true
            }
        });

        return res.status(200).json(medicos);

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
            crm,
            telefone,
            email,
            valorConsulta,
            especialidadeId
        } = req.body;

        const existe = await prisma.medico.findUnique({
            where: { crm }
        });

        if (existe) {
            return res.status(400).json({
                mensagem: "CRM já cadastrado"
            });
        }

        const especialidade = await prisma.especialidade.findUnique({
            where: {
                id: Number(especialidadeId)
            }
        });

        if (!especialidade) {
            return res.status(404).json({
                mensagem: "Especialidade não encontrada"
            });
        }

        const medico = await prisma.medico.create({
            data: {
                nome,
                crm,
                telefone,
                email,
                valorConsulta,
                especialidadeId: Number(especialidadeId)
            }
        });

        return res.status(201).json(medico);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function buscarPorId(req, res) {
    try {
        const { id } = req.params;

        const medico = await prisma.medico.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                especialidade: true
            }
        });

        if (!medico) {
            return res.status(404).json({
                mensagem: "Médico não encontrado"
            });
        }

        return res.status(200).json(medico);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function atualizar(req, res) {
    try {
        const { id } = req.params;

        const medico = await prisma.medico.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!medico) {
            return res.status(404).json({
                mensagem: "Médico não encontrado"
            });
        }

        const atualizado = await prisma.medico.update({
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

        const medico = await prisma.medico.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!medico) {
            return res.status(404).json({
                mensagem: "Médico não encontrado"
            });
        }

        await prisma.medico.delete({
            where: {
                id: Number(id)
            }
        });

        return res.status(200).json({
            mensagem: "Médico removido com sucesso"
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