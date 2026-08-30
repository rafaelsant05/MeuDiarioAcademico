# MeuDiarioAcademico — Atividade 01

Disciplina: Programação para Dispositivos Móveis (React Native / Expo)
Professor: Marcelo Alves Farias — IESB
Pasta: `pratica04`

## Objetivo

Tela inicial de cadastro rápido de disciplinas do semestre, consolidando:
criação de projeto Expo, Core Components, import/export, `StyleSheet` e Flexbox.

## Comando usado para criar o projeto

```bash
npx create-expo-app@latest MeuDiarioAcademico --template blank
cd MeuDiarioAcademico
npx expo install react-native-safe-area-context
```

## Como rodar

```bash
npx expo start
```

Depois é só escanear o QR code com o app Expo Go (Android/iOS).

## Estrutura de arquivos relevante

```
MeuDiarioAcademico/
├── App.js        # Tela principal (cabeçalho, formulário, lista)
├── labels.js      # Rótulos/textos exportados e importados em App.js
├── screenshots/   # Prints da tela funcionando
└── README.md
```

## Decisões de layout (resumo)

- **`SafeAreaView`** (de `react-native-safe-area-context`) envolve toda a tela
  para respeitar notch/status bar, conforme pedido.
- **Linha do formulário** (`flexDirection: 'row'`): `TextInput` com `width: '70%'`
  e `Pressable` (botão) com `width: '28%'`, alinhados com `alignItems: 'center'`
  e espaçados com `justifyContent: 'space-between'`.
- **Lista de disciplinas**: renderizada com `.map()` a partir de um array fixo
  em JS, cada item com `padding`, `margin` e `backgroundColor` próprios.
- **`flex: 1`** usado no container principal e na lista, para ocuparem o
  espaço vertical disponível de forma responsiva.
- Comentários no código (`App.js`) explicam o porquê de cada escolha de
  `justifyContent` / `alignItems`.

## Desafio opcional implementado

- `Button` substituído por `Pressable`, com estilo de "pressionado"
  aplicado via `onPressIn` / `onPressOut`.
- `Switch` "Mostrar apenas obrigatórias" adicionado (ainda sem lógica de
  filtro real).

## Prints da tela

### Tela inicial
![Tela inicial](screenshots/tela-inicial.jpeg)

### Campo preenchido
![Campo preenchido](screenshots/campo-preenchido.jpeg)

### Switch ativado
![Switch ativado](screenshots/switch-ativado.jpeg)


---

Entrega da Atividade 01 — Fundamentos de UI, Componentes e Layout (React Native / Expo).