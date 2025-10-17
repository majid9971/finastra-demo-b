pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo '📦 Checking out code...'
                checkout scm
            }
        }

        stage('Set Environment Variables') {
            steps {
                echo '🔐 Loading environment variables from Jenkins secrets...'
                withCredentials([
                    string(credentialsId: 'PORT', variable: 'PORT'),
                    string(credentialsId: 'MONGO_URI', variable: 'MONGO_URI')
                ]) {
                    // Export variables for runtime
                    sh """
                    echo "PORT=${PORT}" >> .env
                    echo "MONGO_URI=${MONGO_URI}" >> .env
                    """
                    echo "✅ .env file created (values hidden)"
                }
            }
        }

        stage('Install Dependencies') {
            steps {
                echo '📥 Installing npm dependencies...'
                sh 'npm ci || npm install'
            }
        }

        stage('Build') {
            steps {
                echo '🏗️ Building application...'
                sh 'npm run build'
            }
        }

        stage('Test & Coverage') {
            steps {
                echo '🧪 Running tests with coverage...'
                sh 'npm test -- --coverage'
            }
            post {
                always {
                    junit '**/test-results/*.xml' // Optional: if using jest-junit or other reporters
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
                echo '🧹 Cleaning up workspace...'
                deleteDir() // Deletes all files in the workspace
            }
        }
    }

    post {
        always {
            echo '✅ Pipeline completed. Workspace cleaned.'
        }
    }
}
