
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Repository checked out by Jenkins'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('booking-service') {
                    sh 'npm ci'
                }
            }
        }

        stage('Generate Prisma Client') {
            steps {
                dir('booking-service') {
                    sh 'npx prisma generate'
                }
            }
        }

        stage('Run Tests') {
            steps {
                dir('booking-service') {
                    sh 'npm test -- --runInBand'
                }
            }
        }

        stage('Build') {
            steps {
                dir('booking-service') {
                    sh 'npm run build'
                }
            }
        }
    }
}
