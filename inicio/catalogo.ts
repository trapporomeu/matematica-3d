/**
 * Catálogo de Matemática 3D: submatérias e projetos, na ordem da lista geral (1 a 119).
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
        }
      ]
    }
  ]
};
