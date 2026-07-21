# Feature: Login / Sign up

Login e Sign up sao abas do mesmo formulario no app (mesmos campos de email/senha), por isso
compartilham esta pasta. `SignupPage` delega os seletores de email/senha/erros para `LoginPage`
em vez de duplica-los.

```
login/
├── pageobjects/
│   ├── login.page.js
│   └── signup.page.js
└── specs/
    ├── login.spec.js
    └── signup.spec.js
```

Cenarios cobertos: 1, 2, 3 (login), 4, 5, 6, 10 (signup).

Para adicionar um novo fluxo de autenticacao (ex.: forgot-password, 2FA), crie
`pageobjects/forgot-password.page.js` e `specs/forgot-password.spec.js` nesta mesma pasta.
