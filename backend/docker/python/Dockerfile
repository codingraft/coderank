FROM python:3.9-alpine

WORKDIR /app

# Security: Run as non-root user
RUN adduser -D coderunner
USER coderunner

CMD ["python"]
