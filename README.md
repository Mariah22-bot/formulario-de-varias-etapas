# 📋 Formulário de Múltiplas Etapas (Multi-Step Form)

Uma aplicação interativa desenvolvida em React para guiar usuários através de um formulário divido em várias etapas, proporcionando uma experiência de usuário (UX) fluida e organizada.

---

## 🚀 Sobre o Projeto

O objetivo deste projeto é criar um fluxo de cadastro/avaliação passo a passo (Multi-Step Form), onde cada etapa captura informações específicas e mantém o estado das respostas até o envio final.

### ⚡ Principais Funcionalidades

- **Navegação Inteligente:** Botões de "Avançar" e "Voltar" entre as etapas.
- **Validação de Dados:** Verificação de campos antes de permitir o avanço para o próximo passo.
- **Gerenciamento de Estado Global/Local:** Preservação dos dados preenchidos ao longo de todo o fluxo.
- **Interface Responsiva:** Adaptada para dispositivos móveis e desktops.

---

## 🛠️ Tecnologias Utilizadas

- **[React](https://reactjs.org/)** — Biblioteca para construção da interface de usuário
- **[TypeScript](https://www.typescriptlang.org/)** / **JavaScript (ES6+)**
- **[Tailwind CSS](https://tailwindcss.com/)** / **CSS Modules** — Estilização do projeto
- **[Lucide React](https://lucide.dev/)** / **React Icons** — Ícones da interface
- **[Vite](https://vitejs.dev/)** — Build tool rápida para desenvolvimento

---

## 📁 Estrutura de Pastas

```text
src/
├── components/      # Componentes reutilizáveis (Header, StepIndicator, NavigationButtons)
├── steps/           # Componentes para cada etapa do formulário
│   ├── Step1.jsx    # Dados Pessoais / Identificação
│   ├── Step2.jsx    # Avaliação / Informações de Contato
│   └── Step3.jsx    # Confirmação / Resumo Final
├── hooks/           # Custom hooks (ex: useFormSteps, useForm)
├── types/           # Definições de tipos TypeScript (se aplicável)
├── App.jsx          # Componente principal integrando as etapas
└── main.jsx         # Ponto de entrada da aplicação
