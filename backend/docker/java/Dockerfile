FROM openjdk:11-jdk-slim

WORKDIR /app

# Security: Run as non-root user
RUN useradd -m coderunner
USER coderunner

CMD ["java"]
