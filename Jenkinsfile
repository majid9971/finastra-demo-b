pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Set Environment Variables') {
            steps {
                withCredentials([
                    string(credentialsId: 'PORT', variable: 'PORT'),
                    string(credentialsId: 'MONGO_URI', variable: 'MONGO_URI')
                ]) {
                    sh """
                    echo "PORT=${PORT}" >> .env
                    echo "MONGO_URI=${MONGO_URI}" >> .env
                    """
                }
            }
        }

        stage('Install Dependencies') {
            steps {
                echo '📥 Installing dependencies...'
                sh 'npm install'
            }
        }

        stage('Test & Coverage') {
            steps {
                echo '🧪 Running tests with coverage...'
                sh 'npm test -- --coverage'
            }
            post {
                always {
                    // Optional: publish coverage if using jest-html-reporter or jest-lcov
                    publishHTML(target: [
                        allowMissing: true,
                        keepAll: true,
                        reportDir: 'coverage/lcov-report',
                        reportFiles: 'index.html',
                        reportName: 'Code Coverage Report'
                    ])
                }
            }
        }

        stage('Clean Up') {
            steps {
                echo '🧹 Cleaning workspace...'
                deleteDir()
            }
        }
    }

    post {
        always {
            echo '✅ Pipeline finished. Workspace cleaned.'
        }
    }
}
