const fs = require('fs');
const path = require('path');

module.exports = {
  python: {
    image: 'python:3.9-alpine',
    getCmd: (code, input) => {
      return ['python', '-c', code];
    }
  },
  javascript: {
    image: 'node:20-alpine',
    getCmd: (code, input) => {
      return ['node', '-e', code];
    }
  },
  java: {
    image: 'openjdk:11-jdk-slim',
    getCmd: (code, input) => {
      // Java requires file creation and compilation
      return ['sh', '-c', `echo '${code.replace(/'/g, "'\\''")}' > Main.java && javac Main.java && java Main`];
    }
  },
  cpp: {
    image: 'gcc:latest',
    getCmd: (code, input) => {
      return ['sh', '-c', `echo '${code.replace(/'/g, "'\\''")}' > main.cpp && g++ main.cpp -o main && ./main`];
    }
  }
};
