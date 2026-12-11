
pipeline {
    agent any

    parameters {
        booleanParam(
            name: 'RUN_TESTS',
            defaultValue: true,
            description: 'Run booking-service tests?'
        )
    }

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
            when {
                expression {
                    params.RUN_TESTS == true
                }
            }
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

        stage('Archive Artifacts') {
            steps {
                archiveArtifacts artifacts: 'booking-service/dist/**/*', fingerprint: true
            }
        }
    }
}
