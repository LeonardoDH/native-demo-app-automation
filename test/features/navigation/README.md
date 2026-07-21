# Feature: Navigation

Navegacao entre as telas principais (Home, Login, Forms, Menu) pela nav inferior, e o fluxo
de permissoes do sistema Android (Menu > Permissions).

```
navigation/
├── pageobjects/
│   └── menu.page.js
└── specs/
    └── navigation.spec.js
```

`navigation.spec.js` tambem depende de `LoginPage` e `FormsPage` (features `login` e `forms`)
para validar a troca de telas — isso e esperado, ja que o cenario e cross-feature por natureza.

Cenarios cobertos: 7 (navegacao entre telas), 11/bonus (permissao camera antes do microfone).
