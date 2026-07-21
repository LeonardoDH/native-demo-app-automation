require('dotenv').config();

function getEnv(name, { required = false, fallback } = {}) {
  const value = process.env[name];

  if (!value) {
    if (required) {
      throw new Error(
        `Variavel de ambiente obrigatoria "${name}" nao foi definida. ` +
          'Configure-a no seu .env (nao versionado) ou nas variaveis do GitLab CI/CD.'
      );
    }
    return fallback;
  }

  return value;
}

module.exports = { getEnv };
