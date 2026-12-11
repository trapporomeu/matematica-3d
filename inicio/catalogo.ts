/**
 * Catálogo de Matemática 3D: submatérias e projetos, na ordem da lista geral (1 a 232; do 120 em diante, os temas acrescentados depois; "medio": ensino médio).
 * A URL de cada projeto é /<submatéria>/<projeto>/, igual às pastas.
 * Um projeto aparece como "Disponível" assim que a pasta dele ganha um index.html.
 */
import type { MateriaCatalogo } from './tipos-catalogo';

export const MATERIA: MateriaCatalogo = {
  "id": "matematica",
  "nome": "Matemática",
  "chamada": [
    "Formas, medidas e funções ",
    "para pegar com as mãos",
    "."
  ],
  "frase": "Dos primeiros números à geometria espacial e às funções, com objetos 3D que se montam, se abrem e se movem.",
  "submaterias": [
    {
      "slug": "anos-iniciais",
      "nome": "Anos iniciais",
      "descricao": "Formas no dia a dia, material dourado, frações, medidas, relógio e calendário.",
      "projetos": [
        {
          "numero": 100,
          "slug": "formas-geometricas-no-mundo",
          "titulo": "Formas geométricas no mundo",
          "descricao": "Ache cubos, cilindros e esferas numa cidade 3D."
        },
        {
          "numero": 101,
          "slug": "material-dourado",
          "titulo": "Material dourado",
          "descricao": "Unidades, dezenas e centenas para montar e desmontar."
        },
        {
          "numero": 102,
          "slug": "fracoes-com-objetos",
          "titulo": "Frações com objetos",
          "descricao": "Corte pizza, chocolate e bolo em partes iguais."
        },
        {
          "numero": 103,
          "slug": "medidas",
          "titulo": "Medidas",
          "descricao": "Régua, balança e recipientes de litro interativos."
        },
        {
          "numero": 104,
          "slug": "relogio-e-calendario",
          "titulo": "Relógio e calendário",
          "descricao": "Horas, dias, semanas e meses."
        },
        {
          "numero": 159,
          "slug": "multiplicacao-e-divisao",
          "titulo": "Multiplicação e divisão",
          "descricao": "Grupos iguais, malhas e repartir em partes iguais."
        },
        {
          "numero": 160,
          "slug": "dinheiro",
          "titulo": "Dinheiro e troco",
          "descricao": "Cédulas, moedas e contas de compra e troco."
        }
      ]
    },
    {
      "slug": "geometria",
      "nome": "Geometria",
      "descricao": "Sólidos, planificação, volume, seções, poliedros, Pitágoras, transformações e ângulos.",
      "projetos": [
        {
          "numero": 105,
          "slug": "solidos-geometricos",
          "titulo": "Sólidos geométricos",
          "descricao": "Cubo, prisma, pirâmide, cilindro, cone e esfera: faces, arestas e vértices."
        },
        {
          "numero": 106,
          "slug": "planificacao",
          "titulo": "Planificação",
          "descricao": "O sólido que se abre e se fecha."
        },
        {
          "numero": 107,
          "slug": "volume",
          "titulo": "Volume",
          "descricao": "Encha sólidos com água ou cubinhos e compare."
        },
        {
          "numero": 108,
          "slug": "secoes-de-solidos",
          "titulo": "Seções de sólidos",
          "descricao": "Corte com um plano e veja a figura que se forma."
        },
        {
          "numero": 109,
          "slug": "poliedros-de-platao-e-euler",
          "titulo": "Poliedros de Platão e Euler",
          "descricao": "Os cinco poliedros regulares e a relação V − A + F = 2."
        },
        {
          "numero": 110,
          "slug": "solidos-de-revolucao",
          "titulo": "Sólidos de revolução",
          "descricao": "Gire uma figura plana e gere o sólido."
        },
        {
          "numero": 111,
          "slug": "teorema-de-pitagoras",
          "titulo": "Teorema de Pitágoras",
          "descricao": "Prova visual animada."
        },
        {
          "numero": 112,
          "slug": "simetria-rotacao-translacao",
          "titulo": "Simetria, rotação e translação",
          "descricao": "Transformações geométricas no plano e no espaço."
        },
        {
          "numero": 113,
          "slug": "angulos",
          "titulo": "Ângulos",
          "descricao": "Transferidor 3D e ângulos no cotidiano."
        },
        {
          "numero": 161,
          "slug": "area-e-perimetro",
          "titulo": "Área e perímetro",
          "descricao": "O contorno e o espaço de dentro de uma figura."
        },
        {
          "numero": 162,
          "slug": "poligonos",
          "titulo": "Polígonos",
          "descricao": "Triângulos, quadriláteros e os outros, com lados e ângulos."
        },
        {
          "numero": 163,
          "slug": "circunferencia-e-pi",
          "titulo": "Circunferência e o número π",
          "descricao": "Desenrole a roda e descubra o π."
        },
        {
          "numero": 164,
          "slug": "tales-e-semelhanca",
          "titulo": "Teorema de Tales e semelhança",
          "descricao": "Figuras ampliadas, sombras e retas paralelas."
        },
        {
          "numero": 165,
          "slug": "vistas-e-perspectiva",
          "titulo": "Vistas e perspectiva",
          "descricao": "Um objeto visto de frente, de lado e de cima."
        },
        {
          "numero": 225,
          "slug": "trigonometria-no-triangulo",
          "titulo": "Trigonometria no triângulo retângulo",
          "descricao": "Seno, cosseno e tangente medindo alturas."
        },
        {
          "numero": 226,
          "slug": "geometria-analitica",
          "titulo": "Geometria analítica",
          "descricao": "Pontos, retas e circunferências no plano cartesiano.",
          "medio": true
        },
        {
          "numero": 227,
          "slug": "conicas",
          "titulo": "Cônicas",
          "descricao": "Elipse, parábola e hipérbole cortando um cone.",
          "medio": true
        }
      ]
    },
    {
      "slug": "numeros",
      "nome": "Números e operações",
      "descricao": "Decimais, múltiplos e divisores, sequências e números complexos.",
      "projetos": [
        {
          "numero": 220,
          "slug": "numeros-decimais",
          "titulo": "Números decimais",
          "descricao": "Décimos, centésimos e a vírgula no dinheiro e nas medidas."
        },
        {
          "numero": 221,
          "slug": "multiplos-e-divisores",
          "titulo": "Múltiplos e divisores",
          "descricao": "Primos, MMC e MDC com blocos e malhas."
        },
        {
          "numero": 222,
          "slug": "sequencias-e-padroes",
          "titulo": "Sequências e padrões",
          "descricao": "Descobrir a regra e prever o próximo termo."
        },
        {
          "numero": 223,
          "slug": "pa-e-pg",
          "titulo": "Progressões (PA e PG)",
          "descricao": "Sequências que somam ou multiplicam sempre o mesmo valor.",
          "medio": true
        },
        {
          "numero": 224,
          "slug": "numeros-complexos",
          "titulo": "Números complexos",
          "descricao": "O plano de Argand-Gauss e a rotação por i.",
          "medio": true
        }
      ]
    },
    {
      "slug": "funcoes-e-algebra",
      "nome": "Funções e álgebra",
      "descricao": "Gráficos de funções, superfícies, trigonometria, plano cartesiano 3D, probabilidade e estatística.",
      "projetos": [
        {
          "numero": 114,
          "slug": "graficos-de-funcoes",
          "titulo": "Gráficos de funções",
          "descricao": "Afim, quadrática, exponencial e logarítmica com controles deslizantes."
        },
        {
          "numero": 115,
          "slug": "superficies-3d",
          "titulo": "Superfícies 3D",
          "descricao": "Funções de duas variáveis."
        },
        {
          "numero": 116,
          "slug": "trigonometria-no-ciclo",
          "titulo": "Trigonometria no ciclo",
          "descricao": "Seno e cosseno desenhando a onda em tempo real."
        },
        {
          "numero": 117,
          "slug": "plano-cartesiano-3d",
          "titulo": "Plano cartesiano 3D",
          "descricao": "Pontos, retas e planos no espaço."
        },
        {
          "numero": 118,
          "slug": "probabilidade",
          "titulo": "Probabilidade",
          "descricao": "Dados e moedas 3D, com milhares de lançamentos simulados."
        },
        {
          "numero": 119,
          "slug": "estatistica",
          "titulo": "Estatística",
          "descricao": "Gráficos 3D com dados da própria turma."
        },
        {
          "numero": 166,
          "slug": "equacoes-na-balanca",
          "titulo": "Equações na balança",
          "descricao": "Resolver uma equação é deixar a balança em equilíbrio."
        },
        {
          "numero": 167,
          "slug": "numeros-inteiros",
          "titulo": "Números inteiros na reta",
          "descricao": "Negativos, positivos e o zero no termômetro e no elevador."
        },
        {
          "numero": 168,
          "slug": "razao-proporcao-e-porcentagem",
          "titulo": "Razão, proporção e porcentagem",
          "descricao": "Receitas, mapas e descontos."
        },
        {
          "numero": 169,
          "slug": "potencias-e-notacao-cientifica",
          "titulo": "Potências e notação científica",
          "descricao": "Do átomo à galáxia em potências de 10."
        },
        {
          "numero": 228,
          "slug": "equacao-do-segundo-grau",
          "titulo": "Equação do 2º grau",
          "descricao": "Completar quadrados de verdade e a fórmula de Bhaskara."
        },
        {
          "numero": 229,
          "slug": "contagem",
          "titulo": "Contagem e árvore de possibilidades",
          "descricao": "Quantas combinações de roupa, senha ou placa existem."
        },
        {
          "numero": 230,
          "slug": "juros",
          "titulo": "Juros simples e compostos",
          "descricao": "Como uma dívida ou uma poupança cresce com o tempo."
        },
        {
          "numero": 231,
          "slug": "exponencial-e-logaritmo",
          "titulo": "Exponencial e logaritmo",
          "descricao": "Crescimento que dobra e a função que desfaz isso.",
          "medio": true
        },
        {
          "numero": 232,
          "slug": "matrizes-e-sistemas",
          "titulo": "Matrizes e sistemas lineares",
          "descricao": "Tabelas de números e planos que se cruzam no espaço.",
          "medio": true
        }
      ]
    }
  ]
};
