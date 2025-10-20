// Jenkinsfile (Pipeline Declarativo)
pipeline {
    agent any // Executa o pipeline em qualquer agente disponível

    stages {
        stage('Clonar o repositório') {
            steps {
                // O Jenkins fará o checkout automaticamente ao usar
                // 'Pipeline script from SCM'. Mas se for um passo
                // extra, você usaria comandos de SCM aqui.
                // Para o seu caso, o comando 'checkout scm' é implícito.
            }
        }
        stage('Instalar dependências') {
            steps {
                sh 'npm install'
            }
        }
        stage('Executar Testes') {
            steps {
                sh 'NO_COLOR=1 npm run cy:run'
            }
        }
    }
}
