pipeline {
  agent any
  triggers { pollSCM('H/2 * * * *') }
  environment {
    IMAGE = "ashiqmehmood60/task-manager:jenkins-${BUILD_NUMBER}"
    TAG = "jenkins-${BUILD_NUMBER}"
    APP_NAME = "ashiq-task-manager"
    APP_HOST = "ashiq-task-manager.azurewebsites.net"
  }
  stages {
    stage('Checkout')     { steps { checkout scm } }
    stage('Dependencies') { steps { sh 'npm ci' } }
    stage('Build')        { steps { sh 'node --check app.js && node --check server.js' } }
    stage('Test')         { steps { sh 'npm test' } }
    stage('Docker Build') { steps { sh 'docker build --build-arg APP_VERSION=$TAG -t $IMAGE .' } }
    stage('Publish') { steps {
      withCredentials([usernamePassword(credentialsId: 'dockerhub', usernameVariable: 'U', passwordVariable: 'P')]) {
        sh 'echo "$P" | docker login -u "$U" --password-stdin'
        sh 'docker push $IMAGE'
      }
    } }
    stage('Deploy') { steps {
      withCredentials([usernamePassword(credentialsId: 'azure-sp', usernameVariable: 'ID', passwordVariable: 'SECRET'),
                       string(credentialsId: 'azure-tenant', variable: 'TENANT')]) {
        sh 'az login --service-principal -u "$ID" -p "$SECRET" --tenant "$TENANT"'
        sh 'az webapp config container set -g task-rg -n $APP_NAME --container-image-name $IMAGE'
      }
    } }
    stage('Verify') { steps {
      sh 'for i in $(seq 30); do curl -fs https://$APP_HOST/version | grep -qx "$TAG" && exit 0; sleep 10; done; exit 1'
    } }
  }
}
