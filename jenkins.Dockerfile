FROM jenkins/jenkins:lts
USER root
RUN apt-get update && apt-get install -y curl
RUN curl -fsSL https://get.docker.com | sh
RUN curl -sL https://aka.ms/InstallAzureCLIDeb | bash
RUN curl -fsSL https://deb.nodesource.com/setup_24.x | bash - && apt-get install -y nodejs
