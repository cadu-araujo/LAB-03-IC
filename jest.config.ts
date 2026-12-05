/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      // Aqui avisamos o ts-jest para usar um tsconfig específico para testes
      tsconfig: 'tsconfig.json', 
    }],
  },
};