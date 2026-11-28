import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  // Define the number of iterations for the test
  stages: [
    { duration: '10s', target: 10 }, // Ramp up to 10 users over 30 seconds
    { duration: '20m', target: 10 }, // Stay at 10 users for 1 minute
    { duration: '10s', target: 30 }, // Ramp down to 30 users over 30 seconds
    { duration: '20s', target: 30 }, // Ramp down to 0 users over 30 seconds
    { duration: '20s', target: 0 },
],
  thresholds: {
    http_req_duration: ['p(95)<3000', 'max<5000'], // 95% of requests should be below 3000ms
    http_req_failed: ['rate<0.01'], // Error rate should be less than 1%
  }
};

// Define the test function
export default function () {
    const url = 'http://localhost:3000/login'; // Replace with your login endpoint
    const payload = JSON.stringify({
        username: 'Lia.Rosa', // Replace with a valid username
        senha: '425133' // Replace with a valid password
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const resposta = http.post(url, payload, params)

    check(resposta, {
        'Validar que o status é 200': (r) => r.status === 200,
        'Validar que o Token é uma string': (r) => typeof r.json().token == 'string',
    });

    sleep(1); // Sleep for 1 second between requests

}
