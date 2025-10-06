FROM node:20-alpine

WORKDIR /app

# Security: Run as non-root user
RUN adduser -D coderunner
USER coderunner

CMD ["node"]
