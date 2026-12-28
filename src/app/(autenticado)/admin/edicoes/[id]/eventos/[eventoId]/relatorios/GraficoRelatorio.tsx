'use client';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Cell,
    CartesianGrid,
} from 'recharts';

interface DadoGrafico {
    nome: string;
    total: number;
}

export default function GraficoRelatorio({
    dados,
    selecionado,
    onSelecionar,
}: {
    dados: DadoGrafico[];
    selecionado: string | null;
    onSelecionar: (nome: string) => void;
}) {
    return (
        <ResponsiveContainer
            width="100%"
            height={400}
        >
            <BarChart
                data={dados}
                layout="vertical"
                margin={{
                    top: 10,
                    right: 30,
                    left: 20,
                    bottom: 10,
                }}
            >
                <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                />

                <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{
                        fontSize: 11,
                    }}
                />

                <YAxis
                    type="category"
                    dataKey="nome"
                    width={160}
                    tick={{
                        fontSize: 11,
                        fontWeight: 700,
                    }}
                />

                <Tooltip
                    cursor={{
                        fill: '#f8fafc',
                    }}
                    formatter={(value) => [
                        value,
                        'Total',
                    ]}
                    contentStyle={{
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0',
                        boxShadow:
                            '0 10px 30px rgba(15, 23, 42, 0.08)',
                        fontWeight: 700,
                    }}
                />

                <Bar
                    dataKey="total"
                    radius={[
                        0,
                        10,
                        10,
                        0,
                    ]}
                    cursor="pointer"
                    onClick={(data) => {
                        const nome = data?.payload?.nome;

                        if (typeof nome === 'string') {
                            onSelecionar(nome);
                        }
                    }}
                >
                    {dados.map((dado) => (
                        <Cell
                            key={dado.nome}
                            fill={
                                selecionado ===
                                    dado.nome
                                    ? '#003366'
                                    : '#64748b'
                            }
                        />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}