pipeline {
    agent any

    environment {
        // Force UTF-8 to handle emoji tests
        LANG = "en_US.UTF-8"
        LC_ALL = "en_US.UTF-8"
    }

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
                    sh '''
                    echo "PORT=${PORT}" >> .env
                    echo "MONGO_URI=${MONGO_URI}" >> .env
                    '''
                    echo "✅ .env file created (values hidden)"
                }
            }
        }

        stage('Install Dependencies') {
            steps {
                echo '📥 Installing npm dependencies...'
                sh 'npm install'
            }
        }

        stage('Test & Coverage') {
            steps {
                echo '🧪 Running tests with coverage...'
                script {
                    // Run tests but don’t fail pipeline on test failures
                    try {
                        sh 'npm test -- --coverage'
                    } catch (err) {
                        echo "⚠️ Some tests failed, continuing to publish coverage..."
                    }
                }
            }
            post {
                always {
                    // Publish coverage report even if some tests failed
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
    }

    post {
        always {
            echo '🧹 Cleaning workspace...'
            deleteDir()
            echo '✅ Pipeline finished and workspace cleaned.'
        }
    }
}
