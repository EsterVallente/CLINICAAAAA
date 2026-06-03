const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function listar(req, res) {
    try {
        const consultas = await prisma.consulta.findMany({
            include: {
                paciente: true,
                medico: true,
                usuario: true
            }
        });

        return res.status(200).json(consultas);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function cadastrar(req, res) {
    try {
        const {
            dataConsulta,
            observacao,
            pacienteId,
            medicoId,
            usuarioId
        } = req.body;

        const paciente = await prisma.paciente.findUnique({
            where: { id: Number(pacienteId) }
        });

        if (!paciente) {
            return res.status(404).json({
                mensagem: "Paciente não encontrado"
            });
        }

        const medico = await prisma.medico.findUnique({
            where: { id: Number(medicoId) }
        });

        if (!medico) {
            return res.status(404).json({
                mensagem: "Médico não encontrado"
            });
        }

        const usuario = await prisma.usuario.findUnique({
            where: { id: Number(usuarioId) }
        });

        if (!usuario) {
            return res.status(404).json({
                mensagem: "Usuário não encontrado"
            });
        }

        const consultaExistente = await prisma.consulta.findFirst({
            where: {
                medicoId: Number(medicoId),
                dataConsulta: new Date(dataConsulta)
            }
        });

        if (consultaExistente) {
            return res.status(400).json({
                mensagem: "Já existe consulta para esse médico nesse horário"
            });
        }

        const consulta = await prisma.consulta.create({
            data: {
                dataConsulta: new Date(dataConsulta),
                observacao,
                status: "Agendada",
                valor: medico.valorConsulta,
                pacienteId: Number(pacienteId),
                medicoId: Number(medicoId),
                usuarioId: Number(usuarioId)
            }
        });

        return res.status(201).json(consulta);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function buscarPorId(req, res) {
    try {
        const { id } = req.params;

        const consulta = await prisma.consulta.findUnique({
            where: { id: Number(id) },
            include: {
                paciente: true,
                medico: true,
                usuario: true
            }
        });

        if (!consulta) {
            return res.status(404).json({
                mensagem: "Consulta não encontrada"
            });
        }

        return res.status(200).json(consulta);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function atualizar(req, res) {
    try {
        const { id } = req.params;

        const consulta = await prisma.consulta.findUnique({
            where: { id: Number(id) }
        });

        if (!consulta) {
            return res.status(404).json({
                mensagem: "Consulta não encontrada"
            });
        }

        const atualizada = await prisma.consulta.update({
            where: { id: Number(id) },
            data: req.body
        });

        return res.status(200).json(atualizada);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function deletar(req, res) {
    try {
        const { id } = req.params;

        const consulta = await prisma.consulta.findUnique({
            where: { id: Number(id) }
        });

        if (!consulta) {
            return res.status(404).json({
                mensagem: "Consulta não encontrada"
            });
        }

        await prisma.consulta.delete({
            where: { id: Number(id) }
        });

        return res.status(200).json({
            mensagem: "Consulta removida com sucesso"
        });

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function realizar(req, res) {
    try {
        const { id } = req.params;

        const consulta = await prisma.consulta.findUnique({
            where: { id: Number(id) }
        });

        if (!consulta) {
            return res.status(404).json({
                mensagem: "Consulta não encontrada"
            });
        }

        if (consulta.status === "Cancelada") {
            return res.status(400).json({
                mensagem: "Consulta cancelada não pode ser realizada"
            });
        }

        const atualizada = await prisma.consulta.update({
            where: { id: Number(id) },
            data: {
                status: "Realizada"
            }
        });

        return res.status(200).json(atualizada);

    } catch (error) {
        return res.status(500).json.end({
            erro: error.message
        });
    }
}

async function cancelar(req, res) {
    try {
        const { id } = req.params;

        const consulta = await prisma.consulta.findUnique({
            where: { id: Number(id) }
        });

        if (!consulta) {
            return res.status(404).json({
                mensagem: "Consulta não encontrada"
            });
        }

        if (consulta.status === "Realizada") {
            return res.status(400).json({
                mensagem: "Consulta realizada não pode ser cancelada"
            });
        }

        const atualizada = await prisma.consulta.update({
            where: { id: Number(id) },
            data: {
                status: "Cancelada"
            }
        });

        return res.status(200).json(atualizada);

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
    deletar,
    realizar,
    cancelar
};