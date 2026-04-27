# 🎨 Safe Shelter - Frontend

Interface web do projeto **Safe Shelter**, desenvolvida para centralizar e exibir informações sobre abrigos em situações de enchentes.

---

## 📌 1. Apresentação da Ideia

Este projeto foi desenvolvido a partir de um desafio técnico focado em resolver problemas reais causados por enchentes no Brasil.

O frontend foi pensado para oferecer uma **visualização clara, rápida e organizada** das informações, permitindo tomada de decisão em momentos críticos.

---

## ⚠️ 2. Problema Resolvido

Durante enchentes:

- informações sobre abrigos ficam dispersas
- não há clareza sobre disponibilidade
- usuários perdem tempo procurando ajuda

Este sistema resolve isso ao:

- centralizar dados
- exibir status em tempo real
- permitir cadastro rápido de abrigos

---

## 💡 3. Solução Proposta

O frontend consome uma API REST e oferece:

- dashboard com métricas
- listagem de abrigos
- cadastro de novos abrigos
- indicadores visuais de ocupação

---

## 🚀 Tecnologias Utilizadas

- Angular 21
- TypeScript 5.9
- PrimeNG 21
- PrimeFlex 4
- PrimeIcons 7
- RxJS 7.8

---

## 📁 Estrutura do Projeto

```bash
src/
├── app/
│   ├── models/
│   │   └── shelter.model.ts
│   │
│   ├── services/
│   │   └── shelter.service.ts
│   │
│   ├── pages/
│   │   └── shelters/
│   │       ├── shelters.component.ts
│   │       ├── shelters.component.html
│   │       └── shelters.component.scss
│   │
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
│
├── styles.scss
├── index.html
└── main.ts
```

## ⚙️ Configuração

Antes de rodar o frontend, é necessário que o backend esteja rodando:
```bash
http://localhost:3000
```
A aplicação consome:
```bash
http://localhost:3000/shelters
```

## ▶️ Como Rodar o Projeto
🔹 Instalar dependências
```bash
npm install
```
🔹 Executar aplicação
```bash
ng serve
```
🔹 Acessar no navegador
```bash
http://localhost:4200
```

## 📊 Funcionalidades
* 📥 Cadastro de abrigos
* 📋 Listagem de abrigos
* 📊 Dashboard com métricas:
* * total de abrigos
* * disponíveis
* * críticos
* * lotados
* * pessoas abrigadas
* 🔍 Filtro por nome e cidade
* 🎨 Interface moderna com tema customizado
## 🔗 Integração com API
### 📥 Listar abrigos
```bash
GET /shelters
```
📤 Criar abrigo
```bash
POST /shelters
```

## 🧠 Lógica de Status
O status dos abrigos é calculado automaticamente com base na ocupação:
```bash
if (ocupação >= 100%) → "lotado"
if (ocupação >= 70%) → "critico"
else → "disponivel"
```