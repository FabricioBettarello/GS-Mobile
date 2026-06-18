# OrbitaAgro — Monitoramento Agrícola com Dados de Satélite

Aplicativo mobile desenvolvido em **React Native com Expo** para a Global Solution da disciplina **Mobile Development e IoT** (Engenharia de Software — FIAP).

## Descrição da solução

O **OrbitaAgro** conecta a exploração espacial a um problema real da Terra: a produção de alimentos. O app usa **dados de satélite** (índice de vegetação NDVI, umidade do solo, temperatura de superfície e precipitação) para **monitorar áreas agrícolas** e **prever riscos de desastres** como seca, enchente, geada e incêndio.

Com isso, produtores e gestores conseguem acompanhar a saúde das lavouras, receber alertas de risco e tomar decisões de forma rápida e baseada em dados — transformando informação orbital em ação no campo.

### Principais funcionalidades

- **Login** com validação local e sessão persistida.
- **Painel (Dashboard)** com indicadores gerais, gráfico de evolução do NDVI e áreas de maior risco.
- **Áreas monitoradas** com cadastro, edição, remoção e filtro por cultura (CRUD completo).
- **Detalhe da área** com gráficos de NDVI, umidade, temperatura e precipitação ao longo do tempo.
- **Alertas** gerados automaticamente a partir das leituras de satélite (risco alto, umidade crítica, NDVI baixo, geada e excesso de chuva).
- **Perfil** com dados da conta, preferência persistida de notificações e equipe do projeto.

Os dados de satélite são simulados (mock) localmente, mantendo o foco na correta aplicação de React Native e AsyncStorage.

## Integrantes do grupo

| Nome completo            | RM      |
| ------------------------ | ------- |
| Fabricio Bettarello      | 554638  |
| Enzo Miletta             | 98677   |
| Vitor Victorino Couto    | 554965  |

## Como rodar o projeto

Pré-requisitos: Node.js LTS e o app **Expo Go** no celular (ou um emulador Android/iOS).

```bash
npm install
npx expo start
```

Em seguida, escaneie o QR Code com o app Expo Go (Android) ou com a câmera (iOS), ou pressione `a` / `i` no terminal para abrir no emulador.

## Usuário de teste

- **Login:** fiap@teste.com
- **Senha:** 123456

## Tecnologias e conceitos aplicados

- **React Native + Expo (SDK 56)**
- **React Navigation** — Stack (login/detalhe) + Bottom Tabs (navegação principal)
- **AsyncStorage** — persistência de sessão, áreas monitoradas e preferências
- **react-native-chart-kit** — gráficos de séries temporais
- **Context API** — gerenciamento de estado de autenticação e das áreas

## Estrutura do projeto

```
GS-Mobile/
├── App.js
├── app.json
├── index.js
└── src/
    ├── components/      Componentes reutilizáveis (Card, botões, gráficos, etc.)
    ├── context/         AuthContext e FieldsContext
    ├── data/            Dados mock de áreas e satélite
    ├── navigation/      RootNavigator, AppTabs e FieldsStack
    ├── screens/         Login, Dashboard, Áreas, Detalhe, Formulário, Alertas, Perfil
    ├── services/        Camada de acesso ao AsyncStorage
    ├── theme/           Tema espacial escuro (cores, espaçamentos, tipografia)
    └── utils/           Cálculos de métricas e geração de alertas
```

## Telas (mínimo de 5 navegáveis)

1. Login
2. Painel / Dashboard
3. Áreas monitoradas (lista + filtro)
4. Detalhe da área (gráficos)
5. Formulário de cadastro/edição
6. Alertas
7. Perfil
